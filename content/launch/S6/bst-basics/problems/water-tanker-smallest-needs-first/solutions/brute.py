import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    w = int(data[-1])
    served, last = 0, 0
    while True:
        best = 0
        for v in val[1:]:
            if v > last and (best == 0 or v < best):
                best = v
        if best == 0 or best > w:
            break
        w -= best
        last = best
        served += 1
    print(served, w)


main()
