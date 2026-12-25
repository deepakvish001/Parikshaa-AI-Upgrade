import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    start = tuple(data[1:])
    seen = {start}
    stack = [start]
    fewest = len(start)
    largest = max(start)
    while stack:
        row = stack.pop()
        fewest = min(fewest, len(row))
        largest = max(largest, max(row))
        for i in range(len(row) - 1):
            a, b = row[i], row[i + 1]
            if a <= 2 * b and b <= 2 * a:
                after = row[:i] + (a + b,) + row[i + 2 :]
                if after not in seen:
                    seen.add(after)
                    stack.append(after)
    print(fewest, largest)


main()
