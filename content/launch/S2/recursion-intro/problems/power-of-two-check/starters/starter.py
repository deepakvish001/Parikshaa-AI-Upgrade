import sys

sys.setrecursionlimit(20000)


def is_power_of_two(n):
    # Return True if n is a power of two (1, 2, 4, 8, ...), using recursion (no loop).
    # Base cases: n == 1 and odd n. Recursive case: check n // 2.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append("YES" if is_power_of_two(n) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
