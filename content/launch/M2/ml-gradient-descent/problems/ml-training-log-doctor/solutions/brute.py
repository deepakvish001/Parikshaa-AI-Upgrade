import sys


def diagnose(loss, window):
    m = len(loss)
    for i, v in enumerate(loss):
        if v != v or v == float("inf"):
            return "broken", i
    if loss[-1] > loss[0]:
        return "runaway", loss.index(min(loss))
    turns = 0
    for i in range(1, m - 1):
        a, b, c = loss[i - 1], loss[i], loss[i + 1]
        if (b < a and b < c) or (b > a and b > c):
            turns += 1
    if 2 * turns > m - 2:
        return "bouncing", turns
    tail = loss[m - window:]
    if 2 * loss[-1] > loss[0] and 100 * (max(tail) - min(tail)) < loss[0]:
        for s in range(m):
            if 100 * (max(loss[s:]) - min(loss[s:])) < loss[0]:
                return "stuck", s
    return "healthy", loss.index(min(loss))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, window = int(data[at]), int(data[at + 1])
        at += 2
        print(*diagnose([float(v) for v in data[at:at + m]], window))
        at += m


main()
