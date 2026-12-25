import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, p = data[0], data[1], data[2]
    a = data[3:]
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        seen = {}
        clean = 0
        top = None
        for j in range(i - 1, max(0, i - k) - 1, -1):
            v = a[j]
            seen[v] = seen.get(v, 0) + 1
            if seen[v] == 1:
                clean += 1
            elif seen[v] == 2:
                clean -= 1
            value = best[j] + clean - p
            if top is None or value > top:
                top = value
        best[i] = top
    print(best[n])


main()
