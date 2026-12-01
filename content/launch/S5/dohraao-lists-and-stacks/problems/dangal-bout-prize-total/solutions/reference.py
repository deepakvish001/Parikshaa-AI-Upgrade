import sys


def min_prize(s):
    # The stack keeps the wrestlers that still wait for a stronger neighbour on the right.
    # From bottom to top their strengths go strictly down.
    stack = []
    total = 0
    for x in s:
        # Every waiting wrestler that is not stronger than x can lose now.
        while stack and stack[-1] <= x:
            mid = stack.pop()
            # mid loses to the weaker of its two stronger neighbours: the new top or x.
            cost = min(stack[-1], x) if stack else x
            total += cost  # viz: lose
        stack.append(x)  # viz: wait
    # Nobody stronger comes from the right any more. The strengths go down from bottom
    # to top, so each top wrestler loses to the one just below it.
    while len(stack) > 1:
        mid = stack.pop()
        cost = stack[-1]
        total += cost  # viz: tail
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = [int(v) for v in data[1:1 + n]]
    print(min_prize(s))


main()
