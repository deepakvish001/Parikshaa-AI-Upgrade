import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cells = list(data[2])
    removed = []
    left = n
    while left > 0:
        for i in range(n - k + 1):
            seen = [c for c in cells[i:i + k] if c != "*"]
            if seen and seen.count(seen[0]) == len(seen):
                removed.append((i + 1, seen[0]))
                left -= len(seen)
                cells[i:i + k] = ["*"] * k
                break
        else:
            print(-1)
            return
    print(len(removed))
    for p, c in reversed(removed):
        print(p, c)


main()
