import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    seen = {}
    for i in range(n):
        for j in range(i + 1, n):
            s = a[i] + a[j]
            seen[s] = seen.get(s, 0) + 1
    most, total = min((-c, s) for s, c in seen.items())
    print(total, -most)


main()
