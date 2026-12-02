import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    cnt = 1      # number of divisors, modulo MOD
    total = 1    # sum of divisors, modulo MOD
    for i in range(m):
        p, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        cnt = cnt * ((e + 1) % MOD) % MOD   # viz: count
        b = p % MOD                          # reduce p before any multiply
        if b == 1:
            # 1 + p + ... + p^e has e + 1 terms, each 1 modulo MOD
            term = (e + 1) % MOD
        else:
            # (b^(e + 1) - 1) / (b - 1), with the inverse of b - 1 by Fermat
            top = (pow(b, e + 1, MOD) - 1) % MOD
            term = top * pow((b - 1) % MOD, MOD - 2, MOD) % MOD
        total = total * term % MOD           # viz: sum
    sys.stdout.write(f"{cnt}\n{total}\n")


main()
