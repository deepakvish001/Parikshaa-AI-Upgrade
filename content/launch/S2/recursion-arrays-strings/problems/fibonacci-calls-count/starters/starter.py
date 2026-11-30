import sys

sys.setrecursionlimit(20000)

calls = 0


def fib(n):
    # Return fib(n) with plain recursion: fib(n - 1) + fib(n - 2).
    # Add 1 to the global calls every time fib is called (base cases too).
    # Base case: fib(0) = 0, fib(1) = 1.
    global calls
    # TODO: your code here
    return 0


def main():
    global calls
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        calls = 0
        value = fib(n)
        out.append(f"{value} {calls}")
    sys.stdout.write("\n".join(out) + "\n")


main()
