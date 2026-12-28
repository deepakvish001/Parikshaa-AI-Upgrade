import sys
from itertools import combinations


def act(belief, cost):
    return min(sum(p * c for p, c in zip(belief, row)) for row in cost)


def after(belief, test):
    price, rows = test
    for o in range(len(rows[0])):
        joint = [p * rows[s][o] for s, p in enumerate(belief)]
        chance = sum(joint)
        if chance > 0:
            yield chance, [q / chance for q in joint]


def stepwise(belief, cost, tests, left):
    best = act(belief, cost)
    for q in left:
        rest = [z for z in left if z != q]
        bill = tests[q][0]
        for chance, new in after(belief, tests[q]):
            bill += chance * stepwise(new, cost, tests, rest)
        best = min(best, bill)
    return best


def read_all(belief, cost, tests):
    if not tests:
        return act(belief, cost)
    return tests[0][0] + sum(chance * read_all(new, cost, tests[1:]) for chance, new in after(belief, tests[0]))


def main():
    data = [int(q) for q in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        S, A, m = data[at:at + 3]
        at += 3
        prior = [q / 100 for q in data[at:at + S]]
        at += S
        cost = [data[at + i * S:at + (i + 1) * S] for i in range(A)]
        at += A * S
        tests = []
        for _ in range(m):
            price, O = data[at], data[at + 1]
            at += 2
            tests.append((price, [[q / 100 for q in data[at + s * O:at + (s + 1) * O]] for s in range(S)]))
            at += S * O
        listed = min(read_all(prior, cost, list(some)) for size in range(m + 1) for some in combinations(tests, size))
        print("%.6f %.6f %.6f" % (act(prior, cost), listed, stepwise(prior, cost, tests, list(range(m)))))


main()
