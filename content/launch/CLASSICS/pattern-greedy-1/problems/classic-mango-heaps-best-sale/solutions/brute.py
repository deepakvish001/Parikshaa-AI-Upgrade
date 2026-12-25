import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    if n == 1:  # one heap: nothing to split
        a = int(data[2])
        print(k * (2 * a - k + 1) // 2)
        return
    best = [0] + [-1] * k
    for a in map(int, data[2:2 + n]):
        new = best[:]
        for used in range(k + 1):
            if best[used] < 0:
                continue
            earned = 0
            for t in range(1, min(a, k - used) + 1):
                earned += a - t + 1
                new[used + t] = max(new[used + t], best[used] + earned)
        best = new
    print(best[k])


main()
