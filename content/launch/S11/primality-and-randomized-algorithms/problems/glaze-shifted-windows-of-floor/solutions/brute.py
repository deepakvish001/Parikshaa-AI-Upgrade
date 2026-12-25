import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    pattern = sorted(data[2:2 + m])
    row = data[2 + m:]
    total = 0
    for start in range(n - m + 1):
        part = sorted(row[start:start + m])
        d = part[0] - pattern[0]
        total += all(part[i] - pattern[i] == d for i in range(m))
    print(total)


main()
