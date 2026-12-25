import sys


def spins_left(k, w, h):
    # Return the expected number of further spins, modulo 10^9 + 7.
    mod = 1000000007
    m = len(w)
    pi = [0] * (m + 1)
    j = 0
    for i in range(1, m):
        while j > 0 and w[i] != w[j]:
            j = pi[j]
        if w[i] == w[j]:
            j += 1
        pi[i + 1] = j
    j = 0
    for ch in h:
        while j > 0 and ch != w[j]:
            j = pi[j]
        if ch == w[j]:
            j += 1  # viz: read
        if j == m:
            return 0
    value = [0] * (m + 1)
    power = 1
    for x in range(1, m + 1):
        power = power * k % mod
        value[x] = (power + (pow(k, pi[x], mod) if pi[x] else 0)) % mod  # viz: chain
    return (value[m] - value[j]) % mod


def main():
    data = sys.stdin.read().split()
    h = "" if data[2] == "-" else data[2]
    print(spins_left(int(data[0]), data[1], h))


main()
