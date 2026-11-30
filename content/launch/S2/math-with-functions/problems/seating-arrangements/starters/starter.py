import sys


def factorial(n):
    # Return n! = 1 * 2 * ... * n. Remember that 0! = 1.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append(str(factorial(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
