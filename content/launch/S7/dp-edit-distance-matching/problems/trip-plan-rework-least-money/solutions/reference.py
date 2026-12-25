import sys


def rework_cost(a, b, f):
    m = len(b)
    prev = [j * f for j in range(m + 1)]
    for i, x in enumerate(a, 1):
        cur = [i * f] * (m + 1)
        for j in range(1, m + 1):
            y = b[j - 1]
            best = prev[j - 1] + (x - y if x > y else y - x)
            if prev[j] + f < best:
                best = prev[j] + f
            if cur[j - 1] + f < best:
                best = cur[j - 1] + f
            cur[j] = best
        prev = cur  # viz: row
    return prev[m]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, f = data[0], data[2]
    print(rework_cost(data[3:3 + n], data[3 + n:], f))


main()
