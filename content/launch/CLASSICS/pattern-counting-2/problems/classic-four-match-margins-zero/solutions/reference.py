import sys


def count_choices(n, a, b, c, d):
    # Return the number of picks with a[i] + b[j] + c[k] + d[l] == 0.
    seen = {}
    for x in a:
        for y in b:
            seen[x + y] = seen.get(x + y, 0) + 1  # viz: store
    total = 0
    for z in c:
        for w in d:
            total += seen.get(-z - w, 0)  # viz: look
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b, c, d = (data[1 + i * n:1 + (i + 1) * n] for i in range(4))
    print(count_choices(n, a, b, c, d))


main()
