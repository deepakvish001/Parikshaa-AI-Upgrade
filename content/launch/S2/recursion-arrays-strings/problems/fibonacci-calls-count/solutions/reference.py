import sys

sys.setrecursionlimit(20000)

calls = 0


def fib(n):
    # Every call counts itself once, base cases included.
    global calls
    calls += 1
    # Base case: fib(0) = 0, fib(1) = 1.
    if n <= 1:
        return n  # viz: base
    # Leap of faith: both smaller calls return the right value and count their own calls.
    total = fib(n - 1) + fib(n - 2)  # viz: back
    return total


def main():
    global calls
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        calls = 0
        value = fib(n)
        out.append(f"{value} {calls}")  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
