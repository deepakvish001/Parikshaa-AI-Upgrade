import sys
import numpy as np


def small_plates(arrive, prompt, need, budget, a, c):
    n = len(arrive)
    arrive, unread, need = arrive.tolist(), prompt.tolist(), need.tolist()
    first = np.zeros(n, dtype=np.int64)
    ends = {}
    now = step = gap = answers = front = 0
    while front < n or answers:
        if not answers and arrive[front] > now:
            now = arrive[front]
        step += 1
        room = max(0, budget - answers)
        work = answers
        done = front
        while room and done < n and arrive[done] <= now:
            piece = min(room, unread[done])
            unread[done] -= piece
            room -= piece
            work += piece
            if unread[done]:
                break
            done += 1
            break
        length = a + c * work
        now += length
        if answers:
            gap = max(gap, length)
        answers -= ends.pop(step, 0)
        for i in range(front, done):
            first[i] = now
            if need[i] > 1:
                answers += 1
                last = step + need[i] - 1
                ends[last] = ends.get(last, 0) + 1
        front = done
    return first, gap


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, budget, a, c = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = data[at:at + 3 * n].reshape(-1, 3)
        at += 3 * n
        first, gap = small_plates(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), budget, a, c)
        print(" ".join("%d" % x for x in first))
        print("%d" % gap)


main()
