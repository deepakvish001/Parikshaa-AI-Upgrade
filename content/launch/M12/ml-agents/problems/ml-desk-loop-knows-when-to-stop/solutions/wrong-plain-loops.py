import sys
import numpy as np


def replay(calls, secs, cost, window, limits):
    calls, secs, cost = calls.tolist(), secs.tolist(), cost.tolist()
    n = len(calls)
    reasons, numbers = [], []
    for S, T, M, R in limits.tolist():
        done = used = spent = 0
        seen = {}
        while True:
            if done == n:
                reason = "done"
                break
            if done == S:
                reason = "steps"
                break
            if used == T:
                reason = "time"
                break
            if spent + cost[done] > M:
                reason = "money"
                break
            if done >= window:
                seen[calls[done - window]] -= 1
            call = calls[done]
            seen[call] = seen.get(call, 0) + 1
            if seen[call] > R:
                reason = "same"
                break
            spent += cost[done]
            if used + secs[done] > T:
                used = T
                reason = "time"
                break
            used += secs[done]
            done += 1
        reasons.append(reason)
        numbers.append((done, used, spent))
    return reasons, np.array(numbers)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, window = (int(x) for x in data[at:at + 3])
        at += 3
        calls, secs, cost = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        limits = data[at:at + 4 * q].reshape(q, 4)
        at += 4 * q
        reasons, numbers = replay(calls, secs, cost, window, limits)
        for reason, row in zip(reasons, numbers.tolist()):
            print(reason, *row)


main()
