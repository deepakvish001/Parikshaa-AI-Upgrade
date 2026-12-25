import sys


MOD = 10**9 + 7


def total_moves(state, note):
    # state has 0 and 1, note has 0, 1 and ?. Return the total number of moves modulo MOD.
    n = len(state)
    bits = [0] * n
    carry = 0
    for i in range(n - 1, -1, -1):
        if state[i] == "1":
            carry ^= 1
        bits[i] = carry  # viz: bit
    # ways[i]: fitting choices for the bits below i; low0, low1: the sum of them when bit i is 0 or 1
    power, ways, low0, low1, here = [1] * (n + 1), [1] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(n):
        power[i + 1] = power[i] * 2 % MOD
        here[i + 1] = (here[i] + bits[i] * power[i]) % MOD
        zero = low0[i]
        one = (low1[i] + power[i] * ways[i]) % MOD
        if note[i] == "?":
            ways[i + 1] = ways[i] * 2 % MOD
            low0[i + 1] = low1[i + 1] = (zero + one) % MOD
        else:
            ways[i + 1] = ways[i]
            low0[i + 1], low1[i + 1] = (one, zero) if note[i] == "1" else (zero, one)
    total = 0
    for i in range(n - 1, -1, -1):
        if note[i] == "?" or note[i] != state[i]:
            mine = here[i + 1] * ways[i] % MOD
            if bits[i] == 0:
                total += low1[i] + power[i] * ways[i] - mine
            else:
                total += low0[i] - mine
        if note[i] != "?" and note[i] != state[i]:
            break
    return min(total % MOD, -total % MOD)


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        out.append(total_moves(data[1 + 2 * q], data[2 + 2 * q]))
    print("\n".join(map(str, out)))


main()
