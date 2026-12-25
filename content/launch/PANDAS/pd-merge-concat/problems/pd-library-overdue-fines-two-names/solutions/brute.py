import sys

d = sys.stdin.read().split()
p = 1
for _ in range(int(d[0])):
    n, m = int(d[p]), int(d[p + 1])
    p += 2
    loans = [list(map(int, d[p + 4 * i:p + 4 * i + 4])) for i in range(n)]
    p += 4 * n
    rules = [list(map(int, d[p + 3 * i:p + 3 * i + 3])) for i in range(m)]
    p += 3 * m
    out = []
    for loan, book, kept, paid in loans:
        for code, free, rate in rules:
            if code == book:
                due = max(kept - free, 0) * rate - paid
                if due > 0:
                    out.append((-due, loan, book))
    out.sort()
    print(len(out))
    for minus, loan, book in out:
        print(loan, book, -minus)
