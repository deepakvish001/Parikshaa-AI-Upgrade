import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    marks = [int(x) for x in data[2:2 + n]]
    found = []
    for mask in range(1 << n):
        total = 0
        numbers = []
        for i in range(n):
            if mask >> i & 1:
                total ^= marks[i]
                numbers.append(i + 1)
        if total == target:
            found.append(numbers)
    if not found:
        print(-1)
        return
    best = min(found)
    print(len(best), *best)


main()
