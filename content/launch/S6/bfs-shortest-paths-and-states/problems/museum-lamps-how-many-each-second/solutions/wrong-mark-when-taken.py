import sys


def lamps_per_second(n, passages, chosen):
    # passages is a list of pairs. Return (list of counts, rooms left dark).
    adj = [[] for _ in range(n + 1)]
    for a, b in passages:
        adj[a].append(b)
        adj[b].append(a)
    lit = [False] * (n + 1)
    for room in chosen:
        lit[room] = True
    wave = list(chosen)
    counts = []
    dark = n
    for room in chosen:
        lit[room] = True
    while wave:
        counts.append(len(wave))  # viz: second
        dark -= len(wave)
        new = []
        for u in wave:
            for v in adj[u]:
                if not lit[v]:
                    new.append(v)
        for v in new:
            lit[v] = True
        wave = new
    return counts, dark


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    chosen = data[3:3 + k]
    rest = data[3 + k:]
    passages = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    counts, dark = lamps_per_second(n, passages, chosen)
    print(*counts)
    print(dark)


main()
