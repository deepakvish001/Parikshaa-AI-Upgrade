import sys


def best_strips(moisture):
    # moisture[i] is the moisture of plot i. Return the best score for width 1, 2, ..., n.
    n = len(moisture)
    best = [0] * (n + 1)
    stack = []
    for i in range(n + 1):
        now = moisture[i] if i < n else 0
        while stack and moisture[stack[-1]] >= now:
            plot = stack.pop()
            left = stack[-1] if stack else -1
            width = i - left - 1
            best[width] = max(best[width], moisture[plot])  # viz: pop
        if i < n:
            stack.append(i)  # viz: push
    for width in range(n - 1, 0, -1):
        if best[width] == 0:
            best[width] = best[width + 1]
    return best[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    moisture = [int(x) for x in data[1:n + 1]]
    print(*best_strips(moisture))


main()
