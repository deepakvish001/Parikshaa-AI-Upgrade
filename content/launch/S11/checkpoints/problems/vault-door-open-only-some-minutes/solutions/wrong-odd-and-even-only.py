import sys


def can_arrive(n, passages, questions):
    # passages: list of (u, v). questions: list of (t, p, r). Return a string of '0' and '1'.
    out = [[] for _ in range(n + 1)]
    for u, v in passages:
        out[u].append(v)
    depth = [-1] * (n + 1)
    depth[1] = 0
    order = [1]
    g = 0
    for u in order:
        for v in out[u]:
            if depth[v] < 0:
                depth[v] = depth[u] + 1
                order.append(v)
            else:
                g = gcd(g, depth[u] + 1 - depth[v])  # viz: loop
    answer = []
    for t, p, r in questions:
        common = gcd(gcd(g, 2), p)
        answer.append("1" if (r - depth[t]) % common == 0 else "0")  # viz: ask
    return "".join(answer)


def gcd(a, b):
    while b:
        a, b = b, a % b
    return abs(a)


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    passages = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    at = 3 + 2 * m
    questions = [(int(data[at + 3 * i]), int(data[at + 1 + 3 * i]), int(data[at + 2 + 3 * i])) for i in range(q)]
    print(can_arrive(n, passages, questions))


main()
