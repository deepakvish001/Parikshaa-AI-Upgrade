import sys


def learn(cards, start_p, start_q, rate, shrink, rounds):
    P = [list(row) for row in start_p]
    Q = [list(row) for row in start_q]
    errors = []
    for _ in range(rounds):
        for u, i, r in cards:
            old_p, old_q = P[u], Q[i]
            e = r - sum(a * b for a, b in zip(old_p, old_q))
            P[u] = [a + rate * (e * b - shrink * a) for a, b in zip(old_p, old_q)]
            Q[i] = [b + rate * (e * a - shrink * b) for a, b in zip(old_p, old_q)]
        total = 0.0
        for u, i, r in cards:
            total += (r - sum(a * b for a, b in zip(P[u], Q[i]))) ** 2
        errors.append((total / len(cards)) ** 0.5)
    return P, Q, errors


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n_p, n_m, k, n, rounds = (int(x) for x in data[at:at + 5])
        rate, shrink = float(data[at + 5]), float(data[at + 6])
        at += 7
        cards = [(int(data[at + 3 * j]), int(data[at + 3 * j + 1]), int(data[at + 3 * j + 2])) for j in range(n)]
        at += 3 * n
        rows = []
        for _ in range(n_p + n_m):
            rows.append([float(x) for x in data[at:at + k]])
            at += k
        P, Q, errors = learn(cards, rows[:n_p], rows[n_p:], rate, shrink, rounds)
        for row in [errors] + P + Q:
            print(" ".join("%.8f" % v for v in row))


main()
