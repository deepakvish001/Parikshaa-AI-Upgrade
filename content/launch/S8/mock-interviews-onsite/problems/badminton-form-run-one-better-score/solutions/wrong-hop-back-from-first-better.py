import sys


def form_runs(points):
    # Jumps to the first better match, then hops back again to find the second one.
    before, stack, run = [], [], []
    for i, value in enumerate(points):
        while stack and points[stack[-1]] <= value:
            stack.pop()
        p = stack[-1] if stack else -1
        before.append(p)
        stack.append(i)
        if p < 0:
            run.append(i + 1)
            continue
        j = p - 1
        while j >= 0 and points[j] <= value:
            j = before[j]
        run.append(i - j)
    return run


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*form_runs(data[1:]))


main()
