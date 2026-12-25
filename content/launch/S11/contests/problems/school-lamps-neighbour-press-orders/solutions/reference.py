import sys


MOD = 1000000007


# Return (presses, ways), or None when the row can never be dark.
def dark_plan(s):
    n = len(s)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    first = -1
    total, divisor, inside = 0, 1, 1
    for i, c in enumerate(s):
        if c == "1":  # viz: lamp
            if first < 0:
                first = i
            else:
                length = i - first
                total += length
                divisor = divisor * fact[length] % MOD
                inside = inside * pow(2, length - 1, MOD) % MOD
                first = -1
    if first >= 0:
        return None
    ways = fact[total] * pow(divisor, MOD - 2, MOD) % MOD * inside % MOD
    return total, ways


def main():
    answer = dark_plan(sys.stdin.readline().strip())
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
