import sys


MOD = 1000000007


def more_keys(weights, w, t):
    # weights[j] belongs to letter j. Return len(t) + 1 numbers, modulo 1000000007.
    total = sum(weights)
    cost = [total * pow(c, MOD - 2, MOD) % MOD for c in weights]
    m = len(w)
    fail = [0] * (m + 1)
    head = [0] * (m + 1)
    product = 1
    state = 0
    for i in range(1, m + 1):
        if i > 1:
            while state and w[i - 1] != w[state]:
                state = fail[state]
            if w[i - 1] == w[state]:
                state += 1
            fail[i] = state
        product = product * cost[ord(w[i - 1]) - 97] % MOD
        head[i] = (head[fail[i]] + product) % MOD  # viz: prefix
    answers = [head[m]]
    seen = []
    state = 0
    for letter in t:
        if state < m:
            seen.append(letter)
            length = min(m, state + 1)
            while length and any(seen[len(seen) - length + j] != w[j] for j in range(length)):
                length -= 1
            state = length
        answers.append((head[m] - head[state]) % MOD)  # viz: typed
    return answers


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    weights = [int(x) for x in data[1:k + 1]]
    print(*more_keys(weights, data[k + 1], data[k + 2]))


main()
