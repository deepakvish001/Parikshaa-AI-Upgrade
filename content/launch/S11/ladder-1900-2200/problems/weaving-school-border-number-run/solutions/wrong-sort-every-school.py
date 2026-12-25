import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    design = data[1:n + 1]
    kids = [[] for _ in range(n)]
    for i, p in enumerate(data[n + 1:], start=1):
        kids[p - 1].append(i)
    answer = []
    for v in range(n):
        todo, seen = [v], set()
        while todo:
            x = todo.pop()
            seen.add(design[x])
            todo.extend(kids[x])
        best = run = 0
        last = None
        for value in sorted(seen):
            run = run + 1 if last == value - 1 else 1
            last = value
            best = max(best, run)
        answer.append(best)
    print(*answer)


main()
