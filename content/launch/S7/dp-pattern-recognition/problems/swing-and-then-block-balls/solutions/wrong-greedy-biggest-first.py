import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    runs, rest = data[1:n + 1], data[n + 1:]
    taken = []
    total = 0
    for i in sorted(range(min(n, 2000)), key=lambda i: -runs[i]):
        if all(i > j + rest[j] or j > i + rest[i] for j in taken):
            taken.append(i)
            total += runs[i]
    print(total)


main()
