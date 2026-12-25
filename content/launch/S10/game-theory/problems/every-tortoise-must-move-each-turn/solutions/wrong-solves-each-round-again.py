import sys


def judge_rounds(n, edges, rounds):
    # edges: list of (u, v). rounds: list of bed lists. Return a list of (winner, turns).
    out = [[] for _ in range(n + 1)]
    into = [0] * (n + 1)
    for u, v in edges:
        out[u].append(v)
        into[v] += 1
    order = [v for v in range(1, n + 1) if into[v] == 0]
    for u in order:
        for v in out[u]:
            into[v] -= 1
            if into[v] == 0:
                order.append(v)
    rem = [0] * (n + 1)
    for u in reversed(order):
        even = [rem[v] for v in out[u] if rem[v] % 2 == 0]
        if even:
            rem[u] = 1 + min(even)  # viz: fast
        elif out[u]:
            rem[u] = 1 + max(rem[v] for v in out[u])  # viz: slow
        else:
            rem[u] = 0  # viz: stuck
    answer = []
    for beds in rounds:
        for u in reversed(order):
            even = [rem[v] for v in out[u] if rem[v] % 2 == 0]
            if even:
                rem[u] = 1 + min(even)
            elif out[u]:
                rem[u] = 1 + max(rem[v] for v in out[u])
        turns = min(rem[b] for b in beds)
        answer.append(("Asha" if turns % 2 else "Bharat", turns))
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[:3]
    edges = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    at = 3 + 2 * m
    rounds = []
    for _ in range(q):
        k = data[at]
        rounds.append(data[at + 1:at + 1 + k])
        at += k + 1
    for winner, turns in judge_rounds(n, edges, rounds):
        print(winner, turns)


main()
