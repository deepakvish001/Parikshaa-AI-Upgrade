import sys


def hall_summary(plan):
    # plan is a list of n strings of . and #. Return (halls, biggest).
    n, m = len(plan), len(plan[0])
    free = [ch == "." for row in plan for ch in row]
    halls = biggest = 0
    for start in range(n * m):
        if not free[start]:
            continue
        halls += 1
        free[start] = False
        stack = [start]
        size = 0
        while stack:
            v = stack.pop()
            size += 1  # viz: visit
            r, c = divmod(v, m)
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1), (r + 1, c + 1), (r - 1, c - 1), (r + 1, c - 1), (r - 1, c + 1)):
                if 0 <= a < n and 0 <= b < m and free[a * m + b]:
                    free[a * m + b] = False
                    stack.append(a * m + b)
        biggest = max(biggest, size)
    return halls, biggest


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*hall_summary(data[2:2 + n]))


main()
