import sys


MOD = 998244353


def count_crystals(questions):
    # questions is a list of (n, k, r). Return the list of answers.
    top = max(q[0] for q in questions)
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % MOD
    back = [1] * (top + 1)
    back[top] = pow(fact[top], MOD - 2, MOD)
    for i in range(top, 0, -1):
        back[i - 1] = back[i] * i % MOD
    answers = []
    for n, k, r in questions:
        inner = n - k
        total = 0
        for j in range(inner + 1):
            u = inner - j
            extra = n - 1 - r * j - u  # what is left after 1 for each free number
            if extra < 0:
                break
            if u > 0:
                ways = fact[extra + u - 1] * pow(fact[extra] * fact[u - 1], MOD - 2, MOD) % MOD
            else:
                ways = 1 if extra == 0 else 0
            term = ways * pow(fact[j], MOD - 2, MOD) % MOD * pow(fact[u], MOD - 2, MOD) % MOD
            total += term if j % 2 == 0 else -term  # viz: exact
        # rows: C(n, k) * inner! * total, and one of n turns is a crystal
        answers.append(fact[n - 1] * back[k] % MOD * total % MOD)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    questions = [tuple(data[i : i + 3]) for i in range(1, 3 * data[0] + 1, 3)]
    print(*count_crystals(questions), sep="\n")


main()
