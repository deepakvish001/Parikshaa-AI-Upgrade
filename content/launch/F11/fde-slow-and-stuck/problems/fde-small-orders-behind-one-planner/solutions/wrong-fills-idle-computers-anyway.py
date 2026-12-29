import heapq
import json
from collections import deque


def replay(files, computers, per):
    starts, longest = [0] * len(files), {}
    waiting, busy, running = {}, {}, []  # running: a heap of (end, who)
    came, now = 0, 0
    while came < len(files) or running:
        now = min(([running[0][0]] if running else []) + ([files[came]["at"]] if came < len(files) else []))
        while running and running[0][0] <= now:
            busy[heapq.heappop(running)[1]] -= 1
        while came < len(files) and files[came]["at"] <= now:
            waiting.setdefault(files[came]["who"], deque()).append(came)
            came += 1
        while len(running) < computers:
            may = [queue[0] for who, queue in waiting.items() if queue and busy.get(who, 0) < per]
            if not may:
                may = [queue[0] for queue in waiting.values() if queue]
            if not may:
                break
            i = min(may)
            who = files[i]["who"]
            waiting[who].popleft()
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
