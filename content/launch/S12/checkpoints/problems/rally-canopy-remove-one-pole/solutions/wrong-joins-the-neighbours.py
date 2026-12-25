import sys


def remove_pole(x, h):
    # x[i], h[i] describe pole i+1. Return (pole number, twice the area).
    n = len(x)

    def add(stack, i):
        while len(stack) > 1:
            p, q = stack[-2], stack[-1]
            if (x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0:
                break
            stack.pop()
        stack.append(i)

    def wall(stack):
        return sum((x[q] - x[p]) * (h[p] + h[q]) for p, q in zip(stack, stack[1:]))

    hull = []
    for i in range(n):
        add(hull, i)  # viz: push
    total = wall(hull)
    corner = set(hull)
    best, pole = None, None
    for i in range(1, n - 1):
        if i not in corner:
            best, pole = total, i + 1
            break
    for c in range(1, len(hull) - 1):
        left, gone, right = hull[c - 1], hull[c], hull[c + 1]
        part = [left]
        for i in range(left + 1, right + 1):
            if i != gone:
                add(part, i)
        value = total - wall([left, gone, right]) + wall([left, right])
        if best is None or value < best or (value == best and gone + 1 < pole):
            best, pole = value, gone + 1  # viz: better
    return pole, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*remove_pole(data[1::2], data[2::2]))


main()
