import sys

sys.setrecursionlimit(20000)


def digit_product(n):
    # Return the product of the digits of n, using recursion (no loop).
    # Base case: n < 10. Recursive case: last digit times digit_product(n // 10).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(digit_product(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
