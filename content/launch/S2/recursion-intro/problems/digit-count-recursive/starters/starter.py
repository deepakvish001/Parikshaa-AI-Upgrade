import sys

sys.setrecursionlimit(20000)


def digit_count(n):
    # Return the number of digits of n (0 has 1 digit), using recursion (no loop).
    # Base case: n < 10. Recursive case: use digit_count(n // 10).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(digit_count(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
