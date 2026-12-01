import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Python ints have no fixed size, so abs(-2147483648) is simply 2147483648.
    best_i, best, best_abs = 0, 0, -1
    for i in range(n):
        x = int(data[1 + i])
        a = abs(x)                                                             # viz: look
        if a > best_abs:
            best_i, best, best_abs = i + 1, x, a                               # viz: better
    sys.stdout.write(f"{best_i} {best} {best_abs}\n")


main()
