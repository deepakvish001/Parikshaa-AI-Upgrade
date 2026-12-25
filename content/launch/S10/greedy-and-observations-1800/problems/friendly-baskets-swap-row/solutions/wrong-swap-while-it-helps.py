import sys


def best_line(m, row, pairs):
    # pairs is a list of friendly (u, v). Return the smallest reachable row.
    friend = [[a == b for b in range(m + 1)] for a in range(m + 1)]
    for u, v in pairs:
        friend[u][v] = friend[v][u] = True
    end = len(row)
    where = [[] for _ in range(m + 1)]
    for i in range(end - 1, -1, -1):
        where[row[i]].append(i)
    head = [w[-1] if w else end for w in where]
    foes = [[y for y in range(1, m + 1) if not friend[x][y]] for x in range(m + 1)]
    line = []
    for x in row:
        line.append(x)
        j = len(line) - 1
        while j and line[j - 1] > x and friend[line[j - 1]][x]:
            line[j], line[j - 1] = line[j - 1], x
            j -= 1
    return line
    made = []
    for _ in range(end):
        for x in range(1, m + 1):
            at = head[x]
            if at == end:
                continue
            for y in foes[x]:
                if head[y] < at:
                    break
            else:
                made.append(x)  # viz: take
                where[x].pop()
                head[x] = where[x][-1] if where[x] else end
                break
    return made


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, m, k = v[0], v[1], v[2]
    row = v[3:3 + n]
    pairs = [(v[3 + n + 2 * i], v[4 + n + 2 * i]) for i in range(k)]
    print(*best_line(m, row, pairs))


main()
