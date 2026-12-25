import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads):
        adj[u].append((v, i))
        adj[v].append((u, i))

    def search(v, goal, skip, length, seen):
        if v == goal:
            return length % 2 == 0
        for u, i in adj[v]:
            if i != skip and u not in seen:
                seen.add(u)
                found = search(u, goal, skip, length + 1, seen)
                seen.discard(u)
                if found:
                    return True
        return False

    answer = "".join("1" if search(u, v, i, 0, {u}) else "0" for i, (u, v) in enumerate(roads))
    print(answer.count("1"))
    if m:
        print(answer)


main()
