import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    line = data[3:]
    total = 0
    for _ in range(k):
        m = len(line)
        seen = set(range(min(c, m))) | set(range(max(0, m - c), m))
        place = min(seen, key=lambda i: (line[i], i))
        total += line.pop(place)
    print(total)


main()
