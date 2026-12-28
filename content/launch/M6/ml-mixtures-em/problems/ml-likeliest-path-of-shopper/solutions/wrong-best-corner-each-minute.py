import sys
import numpy as np


def shopper_path(start, move, see, heard):
    never = 10 ** 15
    start = np.where(start < 0, never, start)
    move = np.where(move < 0, never, move)
    see = np.where(see < 0, never, see)
    n = len(heard)
    follow = np.zeros((n, len(start)), dtype=np.int64)
    rows = np.arange(len(start))
    rest = see[:, heard[n - 1]]
    for t in range(n - 2, -1, -1):
        total = move + see[:, heard[t + 1]]
        follow[t] = total.argmin(axis=1)
        rest = np.minimum(see[:, heard[t]] + move[rows, follow[t]] + rest[follow[t]], never)
    total = start + see[:, heard[0]]
    total[int(total.argmin())] += (rest - see[:, heard[0]])[int(total.argmin())]
    at = int(total.argmin())
    cost = int(total[at])
    if cost >= never:
        return -1, []
    path = [at]
    for t in range(n - 1):
        at = int(follow[t, at])
        path.append(at)
    return cost, path


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        S, M, n = [int(x) for x in data[at:at + 3]]
        at += 3
        start = data[at:at + S].copy()
        at += S
        move = data[at:at + S * S].reshape(S, S).copy()
        at += S * S
        see = data[at:at + S * M].reshape(S, M).copy()
        at += S * M
        heard = data[at:at + n].copy()
        at += n
        cost, path = shopper_path(start, move, see, heard)
        print(*([cost] + list(path)))


main()
