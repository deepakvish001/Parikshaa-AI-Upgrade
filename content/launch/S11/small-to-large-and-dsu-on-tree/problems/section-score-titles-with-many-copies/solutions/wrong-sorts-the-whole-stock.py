import sys


def section_scores(n, parent, title, copies):
    # parent, title and copies are for sections 1..n (index 0 unused). Return the scores of 1..n.
    total = [dict() for _ in range(n + 1)]
    exact = [dict() for _ in range(n + 1)]
    score = [0] * (n + 1)
    above = [0] * (n + 1)
    answer = [0] * n

    def add(v, t, c):
        old = total[v].get(t, 0)
        new = old + c
        total[v][t] = new
        s = score[v]
        if old > s:
            exact[v][old] -= 1
        if new > s:
            exact[v][new] = exact[v].get(new, 0) + 1
            if old <= s:
                above[v] += 1  # viz: more
        while above[v] > score[v]:
            score[v] += 1
            above[v] -= exact[v].pop(score[v], 0)  # viz: raise

    for v in range(n, 0, -1):
        add(v, title[v], copies[v])
        ordered = sorted(total[v].values(), reverse=True)
        answer[v - 1] = sum(1 for i, c in enumerate(ordered, 1) if c >= i)
        if v > 1:
            p = parent[v]
            if len(total[v]) > len(total[p]):
                for bags in (total, exact, score, above):
                    bags[v], bags[p] = bags[p], bags[v]
            for t, c in total[v].items():
                add(p, t, c)
            total[v] = exact[v] = None
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    title = [0] + [int(x) for x in data[n:2 * n]]
    copies = [0] + [int(x) for x in data[2 * n:]]
    print(*section_scores(n, parent, title, copies))


main()
