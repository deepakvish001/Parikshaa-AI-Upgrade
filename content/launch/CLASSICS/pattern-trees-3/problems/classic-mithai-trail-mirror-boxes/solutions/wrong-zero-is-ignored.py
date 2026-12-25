import sys


def mirror_trails(n, digit, up):
    # digit is indexed 1..n; up[i] is the box before box i, for i = 2..n. Return the count.
    first = [0] * (n + 1)
    after = [0] * (n + 1)
    for box in range(2, n + 1):
        after[box] = first[up[box]]
        first[up[box]] = box
    total = 0
    stack = [(1, 0)]
    while stack:
        box, before = stack.pop()
        mask = before ^ (1 << digit[box] if digit[box] else 0)
        if not first[box] and not mask & (mask - 1):
            total += 1  # viz: mirror
        child = first[box]
        while child:
            stack.append((child, mask))
            child = after[child]
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    digit = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    print(mirror_trails(n, digit, up))


main()
