import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    cnt = 0     # TODO: the number of divisors, modulo MOD
    total = 0   # TODO: the sum of divisors, modulo MOD
    for i in range(m):
        p, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        # TODO: use the prime p and its exponent e
        pass
    sys.stdout.write(f"{cnt}\n{total}\n")


main()
