import sys


def main():
    data = sys.stdin.read().split()
    a, b, k, q = map(int, data[:4])
    pairs = [(int(data[4 + 2 * i]) - 1, int(data[5 + 2 * i]) - 1) for i in range(k)]
    drops = [int(x) - 1 for x in data[4 + 2 * k:]]
    gone = set()
    answers = []
    for step in range(q + 1):
        if step:
            gone.add(drops[step - 1])
        adj = [[] for _ in range(a)]
        for i, (x, y) in enumerate(pairs):
            if i not in gone:
                adj[x].append(y)
        owner = [-1] * b
        total = 0
        for x in range(a):
            seen = [False] * b

            def place(u):
                for y in adj[u]:
                    if not seen[y]:
                        seen[y] = True
                        if owner[y] < 0 or place(owner[y]):
                            owner[y] = u
                            return True
                return False

            if place(x):
                total += 1
        answers.append(total)
    print(*answers)


sys.setrecursionlimit(10000)
main()
