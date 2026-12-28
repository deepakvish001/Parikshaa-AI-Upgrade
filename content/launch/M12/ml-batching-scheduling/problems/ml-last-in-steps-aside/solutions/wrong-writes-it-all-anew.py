import sys
import numpy as np
from collections import deque


def serve(arrive, prompt, need, limit):
    arrive, prompt, need = arrive.tolist(), prompt.tolist(), need.tolist()
    n = len(arrive)
    wrote = [0] * n
    finish = np.zeros(n, dtype=np.int64)
    queue = deque(range(n))
    inside = []
    held = now = thrown = again = 0
    while queue or inside:
        while held + len(inside) > limit:
            i = inside.pop()
            held -= prompt[i] + wrote[i]
            queue.appendleft(i)
            thrown += 1
            again += prompt[i] + wrote[i]
            wrote[i] = 0
        while queue and arrive[queue[0]] <= now:
            i = queue[0]
            if held + prompt[i] + wrote[i] + len(inside) + 1 > limit:
                break
            queue.popleft()
            inside.append(i)
            held += prompt[i] + wrote[i]
        if not inside:
            now = arrive[queue[0]]
            continue
        jump = min(min(need[i] - wrote[i] for i in inside), (limit - held) // len(inside))
        if queue and arrive[queue[0]] > now:
            jump = min(jump, arrive[queue[0]] - now)
        now += jump
        held += jump * len(inside)
        stay = []
        for i in inside:
            wrote[i] += jump
            if wrote[i] == need[i]:
                finish[i] = now
                held -= prompt[i] + wrote[i]
            else:
                stay.append(i)
        inside = stay
    return finish, thrown, again


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + 3 * n].reshape(-1, 3)
        at += 3 * n
        finish, thrown, again = serve(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), limit)
        print(" ".join("%d" % x for x in finish))
        print("%d %d" % (thrown, again))


main()
