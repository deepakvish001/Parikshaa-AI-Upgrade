import sys
import numpy as np


def replay(calls, secs, cost, window, limits):
    n = len(calls)
    S, T, M, R = limits.T
    clock = np.concatenate(([0], np.cumsum(secs)))
    purse = np.concatenate(([0], np.cumsum(cost)))
    seen, most, names = {}, np.zeros(n, dtype=np.int64), calls.tolist()
    for i, name in enumerate(names):
        if i >= window:
            seen[names[i - window]] -= 1
        seen[name] = seen.get(name, 0) + 1
        most[i] = seen[name]
    most = np.maximum.accumulate(most)
    by_time = np.searchsorted(clock[1:], T, side="right")
    by_money = np.searchsorted(purse[1:], M, side="right")
    by_same = np.searchsorted(most, R, side="right")
    stop = np.minimum(np.minimum(S, n), np.minimum(by_time, np.minimum(by_money, by_same)))
    used, spent = clock[stop], purse[stop]
    tests = [stop == n, stop == S, (used == T) | ((stop == by_time) & (stop < n)), stop == by_money, stop == by_same]
    which = np.select(tests, [0, 1, 2, 3, 4], 5)
    cut = which == 5
    used = np.where(cut, T, used)
    spent = np.where(cut, purse[np.minimum(stop + 1, n)], spent)
    words = ["done", "steps", "time", "money", "same", "time"]
    return [words[w] for w in which], np.stack([stop, used, spent], axis=1)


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
