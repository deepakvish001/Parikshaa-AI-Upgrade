import sys


def walk(n, depth, lines):
    # This call starts: print it, 2 spaces for every level above it.
    lines.append("  " * depth + "walk(" + str(n) + ")")  # viz: visit
    # Base case: walk(0) and walk(1) are leaves. They count only themselves.
    if n < 2:
        total = 1  # viz: leaf
        return total
    # Leap of faith: each child prints its whole subtree and returns its number of calls.
    left = walk(n - 1, depth + 1, lines)
    right = walk(n - 2, depth + 1, lines)
    total = 1 + left + right  # viz: combine
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    lines = []
    for q in range(t):
        n = int(data[1 + q])
        calls = walk(n, 0, lines)
        lines.append("calls: " + str(calls))
    sys.stdout.write("\n".join(lines) + "\n")


main()
