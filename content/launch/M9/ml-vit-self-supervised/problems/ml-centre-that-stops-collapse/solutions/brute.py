import sys
import math


def log_shares(row):
    top = max(row)
    whole = top + math.log(sum(math.exp(v - top) for v in row))
    return [v - whole for v in row]


def solve(teacher, student, n, V, K, Tt, Ts):
    c = [sum(col) / len(teacher) for col in zip(*teacher)]
    for _ in range(30000):
        rows = [log_shares([(v - w) / Tt for v, w in zip(r, c)]) for r in teacher]
        move = 0.0
        for k in range(K):
            col = [r[k] for r in rows]
            top = max(col)
            average = top + math.log(sum(math.exp(v - top) for v in col) / len(col))
            step = Tt * (average + math.log(K))
            c[k] += step
            move = max(move, abs(step))
        if move < 1e-14:
            break
    middle = sum(c) / K
    c = [v - middle for v in c]
    loss, pairs = 0.0, 0
    for g in range(2):
        for v in range(V):
            if g == v:
                continue
            for i in range(n):
                p = log_shares([(a - b) / Tt for a, b in zip(teacher[g * n + i], c)])
                r = log_shares([a / Ts for a in student[v * n + i]])
                loss -= sum(math.exp(a) * b for a, b in zip(p, r))
                pairs += 1
    return c, loss / pairs


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, V, K = map(int, lines[at].split())
        Tt, Ts = map(float, lines[at + 1].split())
        at += 2
        rows = [[float(v) for v in x.split()] for x in lines[at:at + (2 + V) * n]]
        at += (2 + V) * n
        c, loss = solve(rows[:2 * n], rows[2 * n:], n, V, K, Tt, Ts)
        print(" ".join("%.8f" % v for v in c))
        print("%.8f" % loss)


main()
