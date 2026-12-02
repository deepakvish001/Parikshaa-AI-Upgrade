import sys

MOD = 1000000007


def power(base, e):
    # base^e mod MOD by fast power; base and result stay below MOD, so products stay below MOD^2.
    result = 1
    base %= MOD
    while e > 0:
        if e % 2 == 1:
            result = result * base % MOD
        base = base * base % MOD
        e //= 2
    return result


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        r = int(data[1 + 2 * i])
        n = int(data[2 + 2 * i])
        rm = r % MOD  # r can be 10^18: reduce it before anything else
        if rm == 1:
            # every term is 1 mod MOD, and there are n + 1 terms
            ans = (n + 1) % MOD  # viz: special
        else:
            pw = power(rm, n + 1)  # viz: power
            # (r^(n+1) - 1) / (r - 1): divide by multiplying with the inverse, by Fermat
            inv = power(rm - 1 + MOD, MOD - 2)  # viz: inverse
            ans = (pw - 1 + MOD) % MOD * inv % MOD  # viz: answer
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
