import sys
import math


def best_average(k, words, score):
    kids, gain = [{}], [0]
    for word, points in zip(words, score):
        u = 0
        for ch in word:
            c = ord(ch) - 97
            if c not in kids[u]:
                kids[u][c] = len(kids)
                kids.append({})
                gain.append(0)
            u = kids[u][c]
        gain[u] += points
    size = len(kids)
    go = [[0] * k for _ in range(size)]
    fail = [0] * size
    order = [0]
    for u in order:
        if u:
            go[u] = go[fail[u]][:]
            gain[u] += gain[fail[u]]
        for c, v in kids[u].items():
            fail[v] = go[fail[u]][c] if u else 0
            go[u][c] = v
            order.append(v)
    low = -10**18
    rows = [[0] * size]
    for length in range(1, size + 1):
        now = [low] * size
        for u, total in enumerate(rows[-1]):
            if total == low:
                continue
            for v in go[u]:
                if total + gain[v] > now[v]:
                    now[v] = total + gain[v]
        rows.append(now)  # viz: length
    p, q = None, 1
    for v in range(size):
        last = rows[size][v]
        if last == low:
            continue
        a, b = None, 1
        for i in range(size):
            if rows[i][v] != low and (a is None or (last - rows[i][v]) * b < a * (size - i)):
                a, b = last - rows[i][v], size - i
        if p is None or a * q > p * b:
            p, q = a, b
    g = math.gcd(p, q)
    return p // g, q // g


def main():
    data = sys.stdin.read().split()
    print(*best_average(int(data[0]), data[2::2], [int(x) for x in data[3::2]]))


main()
