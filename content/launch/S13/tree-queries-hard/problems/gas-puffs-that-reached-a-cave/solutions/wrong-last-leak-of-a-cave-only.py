import sys


def solve(n, p, w, ops):
    leaks, open_leak = [], {}
    answers = []
    for kind, t, v in ops:
        if kind == 1:
            leaks = [leak for leak in leaks if leak[0] != v] + [[v, t, None]]
            open_leak = {leak[0]: i for i, leak in enumerate(leaks) if leak[2] is None}
        elif kind == 2:
            leaks[open_leak.pop(v)][2] = t
        else:
            puffs = 0
            for cave, start, end in leaks:
                a, b, minutes = cave, v, 0
                while a != b:
                    if a < b:
                        a, b = b, a
                    minutes += w[a]
                    a = p[a]
                last = t - minutes  # a puff must be out by this minute
                if end is not None and end < last:
                    last = end
                if last > start:
                    puffs += last - start
            answers.append(puffs)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    w = [0, 0] + data[at:at + n - 1]
    at += n - 1
    need = (0, 3, 3, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, w, ops))))


main()
