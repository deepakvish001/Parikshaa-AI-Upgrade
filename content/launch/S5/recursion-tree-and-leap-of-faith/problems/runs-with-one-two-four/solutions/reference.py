import sys

sys.setrecursionlimit(10000)


def ways(n):
    # Base case 1: the last shot went past the target, so this order is impossible.
    if n < 0:
        return 0  # viz: miss
    # Base case 2: exactly 0 runs left. Stopping here is one finished order.
    if n == 0:
        return 1  # viz: exact
    # Leap of faith: each call below already counts the orders for fewer runs.
    # The first ball is 1, 2 or 4; the rest of the innings is a smaller problem.
    a = ways(n - 1)
    b = ways(n - 2)
    c = ways(n - 4)
    total = a + b + c  # viz: combine
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(ways(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
