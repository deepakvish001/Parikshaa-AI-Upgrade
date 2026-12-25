import sys


MOD = 998244353
fact = [1] * 200001
for i in range(1, 200001):
    fact[i] = fact[i - 1] * i % MOD
back = [1] * 200001
back[200000] = pow(fact[200000], MOD - 2, MOD)
for i in range(200000, 0, -1):
    back[i - 1] = back[i] * i % MOD


def count_rows(k, s):
    # s uses the first k letters. Return the number of reachable strings modulo MOD.
    stack = []
    for c in s:
        if len(stack) > 1 and stack[-2] == c:
            stack.pop()
        elif stack and stack[-1] == c:
            continue
        else:
            stack.append(c)  # viz: push
    steps = len(s) - 1
    trips = (len(s) - len(stack)) // 2
    total, power, before = 0, 1, 0
    for i in range(trips + 1):
        ways = fact[steps] * back[i] % MOD * back[steps - i] % MOD
        total += (ways - before) * power % MOD
        before = ways
        power = power * (k - 1) % MOD
    return total % MOD


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        out.append(count_rows(int(data[1 + 2 * q]), data[2 + 2 * q]))
    print("\n".join(map(str, out)))


main()
