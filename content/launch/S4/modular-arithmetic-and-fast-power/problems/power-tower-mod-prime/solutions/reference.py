import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        base = a % MOD   # reduce a first: a can be up to 10^18
        if base == 0:
            # 0 to the power b^c: 1 when b^c = 0 (b = 0 and c >= 1), else 0
            ans = 1 if (b == 0 and c > 0) else 0   # viz: zero
        else:
            # Fermat: base^(MOD - 1) = 1, so only b^c mod (MOD - 1) matters
            e = pow(b, c, MOD - 1)   # viz: exp
            ans = pow(base, e, MOD)   # viz: ans
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
