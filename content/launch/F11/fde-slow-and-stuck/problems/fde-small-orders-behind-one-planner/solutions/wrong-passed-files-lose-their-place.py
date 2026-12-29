import heapq
import json
from collections import deque


def replay(files, computers, per):
    starts, longest = [0] * len(files), {}
    waiting, busy, running = deque(), {}, []
    came, now = 0, 0
    while came < len(files) or running:
        now = min(([running[0][0]] if running else []) + ([files[came]["at"]] if came < len(files) else []))
        while running and running[0][0] <= now:
            busy[heapq.heappop(running)[1]] -= 1
        while came < len(files) and files[came]["at"] <= now:
            waiting.append(came)
            came += 1
        passed = 0
        while len(running) < computers and passed < len(waiting):
            i = waiting.popleft()
            who = files[i]["who"]
            if busy.get(who, 0) >= per:
                waiting.append(i)
                passed += 1
                continue
            passed = 0
            busy[who] = busy.get(who, 0) + 1
            heapq.heappush(running, (now + files[i]["takes"], who))
            starts[i] = now
            longest[who] = max(longest.get(who, 0), now - files[i]["at"])
    return {"starts": starts, "longest": longest}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        files = [{"who": f[0], "at": f[1], "takes": f[2]} for f in case["files"]]
        was = replay([dict(f) for f in files], case["computers"], case["computers"])
        rule = replay([dict(f) for f in files], case["computers"], case["per"])
        print(json.dumps({"as_it_was": was, "with_the_rule": rule}, sort_keys=True))


main()
