import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W, T = data[:3]
    things = list(zip(data[3::2], data[4::2]))
    best = 0
    for mask in range(1 << n):
        picked = [things[i] for i in range(n) if mask >> i & 1]
        weight = sum(w for w, v in picked)
        free = max([0] + [w for w, v in picked if w <= T])
        if weight - free <= W:
            best = max(best, sum(v for w, v in picked))
    print(best)


main()
