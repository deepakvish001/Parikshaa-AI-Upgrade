import sys


def main():
    data = sys.stdin.read().split()
    x = [int(v) for v in data[1:]]
    best = None
    for j in range(-1, len(x)):
        order = x if j < 0 else [x[j]] + x[:j] + x[j + 1:]
        total, need = 0, 0
        for v in order:
            total += v
            need = max(need, -total)
        if best is None or need < best:
            best = need
    print(best)


main()
