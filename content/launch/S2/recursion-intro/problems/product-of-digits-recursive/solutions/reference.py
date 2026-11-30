import sys

sys.setrecursionlimit(20000)


def digit_product(n):
    # Base case: a one-digit number is its own product.
    if n < 10:
        return n  # viz: base
    # Leap of faith: digit_product(n // 10) multiplies all digits but the last one.
    rest = digit_product(n // 10)  # viz: back
    return (n % 10) * rest


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = digit_product(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
