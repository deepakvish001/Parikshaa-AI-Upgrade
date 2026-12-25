import sys


def word_rank(word):
    # Return the position of word among all arrangements of its letters, modulo 1000000007.
    MOD = 1000000007
    n = len(word)
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = (MOD - MOD // i) * inv[MOD % i] % MOD
    left = [0] * 26
    ways = 1
    for i, ch in enumerate(word):
        c = ord(ch) - 97
        left[c] += 1
        ways = ways * (i + 1) % MOD * inv[left[c]] % MOD
    rank = 1
    for i, ch in enumerate(word):
        c = ord(ch) - 97
        size = n - i
        smaller = sum(left[:c])
        rank = (rank + ways * smaller % MOD * inv[size]) % MOD
        ways = ways * left[c] % MOD * inv[size] % MOD  # viz: pick
        left[c] -= 1
    return rank


def main():
    print(word_rank(sys.stdin.readline().strip()))


main()
