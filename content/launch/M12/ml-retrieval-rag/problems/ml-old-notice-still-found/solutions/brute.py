import sys


def find_notices(queries, rows, k):
    board = []
    for name, version, gone, vector in rows:
        newer = any(r[0] == name and r[1] > version for r in rows)
        if not newer and gone == 0:
            board.append((name, vector))
    answers = []
    for query in queries:
        scored = []
        for name, vector in board:
            score = 0
            for x, y in zip(query, vector):
                score += x * y
            scored.append((-score, name))
        scored.sort()
        answers.append([(name, -minus) for minus, name in scored[:k]])
    return answers


def main():
    lines = iter(sys.stdin.read().strip().split("\n"))
    for _ in range(int(next(lines))):
        n, d, q, k = map(int, next(lines).split())
        rows = []
        for _ in range(n):
            r = list(map(int, next(lines).split()))
            rows.append((r[0], r[1], r[2], r[3:]))
        queries = [list(map(int, next(lines).split())) for _ in range(q)]
        for found in find_notices(queries, rows, k):
            print(" ".join("%d %d" % pair for pair in found) or "none")


main()
