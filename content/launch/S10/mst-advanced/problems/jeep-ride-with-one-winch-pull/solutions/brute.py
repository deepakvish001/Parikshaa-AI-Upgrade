import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    adj = [[] for _ in range(n + 1)]
    strengths = {0}
    for at in range(3, 3 + 3 * m, 3):
        u, v, w = data[at:at + 3]
        adj[u].append((v, w))
        adj[v].append((u, w))
        strengths.add(w)
    ordered = sorted(strengths)
    for at in range(3 + 3 * m, len(data), 2):
        a, b = data[at], data[at + 1]
        answer = -1
        for s in ordered:
            seen = {(a, 0)}
            todo = [(a, 0)]
            while todo:
                x, used = todo.pop()
                for y, w in adj[x]:
                    states = []
                    if w <= s:
                        states.append((y, used))
                    if not used:
                        states.append((y, 1))
                    for state in states:
                        if state not in seen:
                            seen.add(state)
                            todo.append(state)
            if (b, 0) in seen or (b, 1) in seen:
                answer = s
                break
        print(answer)


main()
