import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    parts = [[int(x) for x in data[2:]]]
    total = 0
    for _ in range(min(k, len(parts[0]) // 2)):
        best, where = 0, None
        for index, part in enumerate(parts):
            low, at = 0, None
            for i, p in enumerate(part):
                if at is None or p < low:
                    low, at = p, i
                if p - low > best:
                    best, where = p - low, (index, at, i)
        if where is None:
            break
        index, i, j = where
        part = parts.pop(index)
        parts += [part[:i], part[j + 1:]]
        total += best
    print(total)


main()
