import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    r, c = d[0], d[1]
    rn = d[2:2 + r]
    cn = d[2 + r:2 + r + c]
    cap = [d[2 + r + c + i * c:2 + r + c + (i + 1) * c] for i in range(r)]
    rows = [[row for row in itertools.product(*[range(v + 1) for v in cap[i]]) if sum(row) == rn[i]] for i in range(r)]
    seen = [[set() for _ in range(c)] for _ in range(r)]
    found = False
    for table in itertools.product(*rows):
        if all(sum(table[i][j] for i in range(r)) == cn[j] for j in range(c)):
            found = True
            for i in range(r):
                for j in range(c):
                    seen[i][j].add(table[i][j])
    if not found:
        print("NO")
        return
    for i in range(r):
        print(*[min(s) if len(s) == 1 else -1 for s in seen[i]])


import itertools
main()
