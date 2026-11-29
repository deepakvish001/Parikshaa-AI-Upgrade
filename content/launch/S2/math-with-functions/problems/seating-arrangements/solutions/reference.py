import sys


def factorial(n):
    # 0! = 1 and 1! = 1: for n = 0 or 1 the loop never runs and result stays 1.
    result = 1
    for i in range(2, n + 1):
        result *= i  # viz: multiply
    return result


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        answer = factorial(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
