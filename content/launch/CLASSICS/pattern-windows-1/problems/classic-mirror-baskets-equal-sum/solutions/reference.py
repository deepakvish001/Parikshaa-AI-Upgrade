import sys


def fewest_changes(a, m):
    # Return the fewest changes.
    n = len(a)
    d = [0] * (2 * m + 2)
    for i in range(n // 2):
        x, y = a[i], a[n - 1 - i]
        if x > y:
            x, y = y, x
        d[2] += 2
        d[x + 1] -= 1
        d[x + y] -= 1
        d[x + y + 1] += 1
        d[y + m + 1] += 1  # viz: pair
    best = n
    cost = 0
    for t in range(2, 2 * m + 1):
        cost += d[t]
        if cost < best:
            best = cost
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[1])
    a = [int(x) for x in data[2:]]
    print(fewest_changes(a, m))


main()
