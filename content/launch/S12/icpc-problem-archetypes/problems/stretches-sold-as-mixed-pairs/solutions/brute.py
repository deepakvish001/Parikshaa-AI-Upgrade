import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    total = 0
    for left in range(n):
        seen = {}
        top = 0
        for right in range(left, n):
            seen[c[right]] = seen.get(c[right], 0) + 1
            top = max(top, seen[c[right]])
            length = right - left + 1
            if length % 2 == 0 and 2 * top <= length:
                total += 1
    print(total)


main()
