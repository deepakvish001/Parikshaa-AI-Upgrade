import sys


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    code = data[3:3 + n]
    for length in range(1, n + 1):
        for start in range(n - length + 1):
            part = code[start:start + length]
            if sum(1 for c in set(part) if part.count(c) >= m) >= k:
                print(length, start + 1)
                return
    print(-1)


main()
