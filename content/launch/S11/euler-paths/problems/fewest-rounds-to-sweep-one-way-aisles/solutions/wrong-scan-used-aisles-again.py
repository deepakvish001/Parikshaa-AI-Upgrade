import sys


def sweep_rounds(n, aisles):
    # aisles[i] = (a, b) is aisle i + 1. Return the rounds as lists of aisle numbers.
    m = len(aisles)
    ahead = [b for _, b in aisles]
    out = [[] for _ in range(n + 1)]
    extra = [0] * (n + 1)
    root = list(range(n + 1))

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    for i, (a, b) in enumerate(aisles):
        out[a].append(i)
        extra[a] += 1
        extra[b] -= 1
        root[find(a)] = find(b)
    waiting = [[] for _ in range(n + 1)]
    for door in range(1, n + 1):
        for _ in range(-extra[door]):
            waiting[find(door)].append(door)
    for door in range(1, n + 1):
        for _ in range(extra[door]):
            source = waiting[find(door)].pop()
            out[source].append(len(ahead))  # viz: pretend
            ahead.append(door)
    at = [0] * (n + 1)
    used = bytearray(len(ahead))
    rounds = []
    for start in range(1, n + 1):
        if at[start] == len(out[start]):
            continue
        stack = [(start, -1)]
        circuit = []
        while stack:
            door, came = stack[-1]
            e = -1
            for other in out[door]:
                if not used[other]:
                    e = other
                    break
            if e >= 0:
                used[e] = 1
                at[door] += 1
                stack.append((ahead[e], e))
            else:
                stack.pop()
                if came >= 0:
                    circuit.append(came)
        circuit.reverse()
        cut = next((k for k, e in enumerate(circuit) if e >= m), -1)
        circuit = circuit[cut + 1:] + circuit[:cut + 1]
        walk = []
        for e in circuit:
            if e < m:
                walk.append(e + 1)
            else:
                rounds.append(walk)  # viz: cut
                walk = []
        if walk:
            rounds.append(walk)
    return rounds


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    aisles = [(next(data), next(data)) for _ in range(m)]
    rounds = sweep_rounds(n, aisles)
    print(len(rounds))
    for walk in rounds:
        print(len(walk), *walk)


main()
