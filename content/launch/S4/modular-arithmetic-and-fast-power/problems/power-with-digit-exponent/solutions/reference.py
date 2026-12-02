import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        a = int(data[1 + 2 * i]) % MOD
        b = data[2 + 2 * i]
        # pw[d] = a^d mod MOD for every digit d, so a^d costs 1 lookup.
        pw = [1] * 10
        for d in range(1, 10):
            pw[d] = pw[d - 1] * a % MOD
        # Horner on the digits: if r = a^p, then a^(10p + d) = r^10 * a^d.
        # r and pw[d] are below MOD, so every product stays below about 10^18.
        r = 1
        for ch in b:
            d = ord(ch) - 48
            r = pow(r, 10, MOD) * pw[d] % MOD  # viz: digit
        out.append(r)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
