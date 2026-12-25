import sys
from math import gcd
from operator import itemgetter, mul

MOD = 998244353


def partitions(top):
    # parts[m] = number of partitions of m, from parts[m-1] + parts[m-2] - parts[m-5] - parts[m-7] + ...
    parts, plus, minus = [1], [-1], [-1]  # the extra -1 on both sides cancels out
    k = 1
    take_plus = take_minus = None
    for m in range(1, top + 1):
        if m in (k * (3 * k - 1) // 2, k * (3 * k + 1) // 2):
            (plus if k % 2 == 1 else minus).append(-m)
            take_plus, take_minus = itemgetter(*plus, -1), itemgetter(*minus, -1)
            k += m == k * (3 * k + 1) // 2
        parts.append((sum(take_plus(parts)) - sum(take_minus(parts))) % MOD)  # viz: part
    return parts


def pairs(parts, rest, a, b, g):
    # Sum of parts[i] * parts[j] over a * i + b * j = rest.
    i = 0
    while a * i <= rest and (rest - a * i) % b != 0:
        i += 1
    if a * i > rest:
        return 0
    j = (rest - a * i) // b
    left = parts[i : rest // a + 1 : b // g]
    right = parts[j :: -(a // g)]
    return sum(map(mul, left, right))


def count_collections(questions):
    # questions is a list of (n, a, b). Return the list of answers.
    parts = partitions(max(n // min(a, b) for n, a, b in questions))
    answers = []
    for n, a, b in questions:
        g = gcd(a, b)
        both = a // g * b
        total = 0
        if g == min(a, b):
            total = parts[n // g] if n % g == 0 else 0  # one size makes the other: only g matters
        elif n % g == 0:
            for k in range(n + 1):
                if k * (3 * k - 1) // 2 * both > n:
                    break
                for w in {k * (3 * k - 1) // 2, k * (3 * k + 1) // 2}:
                    if w * both <= n:
                        total += (-1) ** k * pairs(parts, n - w * both, a, b, g)
        answers.append(total % MOD)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    questions = [tuple(data[i : i + 3]) for i in range(1, 3 * data[0] + 1, 3)]
    print(*count_collections(questions), sep="\n")


main()
