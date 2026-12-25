import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    series = [int(x) for x in data[1:n + 1]]
    total = 0
    for l in range(n):
        seen = set()
        low = high = series[l]
        for r in range(l, n):
            value = series[r]
            seen.add(value)
            if value < low:
                low = value
            if value > high:
                high = value
            if high - low + 1 == len(seen):
                total += 1
    print(total)


main()
