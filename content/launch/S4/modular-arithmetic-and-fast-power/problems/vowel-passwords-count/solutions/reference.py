import sys

MOD = 1000000007  # written as an integer, never as 1e9 + 7 (that is a float)


def power(base, e):
    # base^e mod MOD by fast power: about 60 rounds for e <= 10^18.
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
        n = int(data[1 + i])
        total = power(26, n)  # viz: total
        novowel = power(21, n)  # viz: novowel
        # total - novowel can be negative after both are reduced; + MOD makes it 0..2 * MOD - 2.
        ans = (total - novowel + MOD) % MOD  # viz: answer
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
