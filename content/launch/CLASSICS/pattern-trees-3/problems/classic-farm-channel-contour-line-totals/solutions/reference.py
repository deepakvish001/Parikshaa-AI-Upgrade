import sys


def line_totals(n, crates, left, right):
    # Pumps are 1..n, pump 1 is the start, 0 means no channel. Return the totals of lines 0, 1, 2, ...
    total = []
    stack = [(1, 0)]
    while stack:
        pump, line = stack.pop()
        if line == len(total):
            total.append(0)
        while pump:
            total[line] += crates[pump]  # viz: add
            if left[pump]:
                stack.append((left[pump], line + 1))
            pump = right[pump]
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    crates = [0] + [int(x) for x in data[1::3]]
    left = [0] + [int(x) for x in data[2::3]]
    right = [0] + [int(x) for x in data[3::3]]
    total = line_totals(n, crates, left, right)
    print(len(total))
    print(*total)


main()
