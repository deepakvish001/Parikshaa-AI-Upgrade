import sys
d = list(map(int, sys.stdin.read().split()))
n, q = d[0], d[1]
books = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
total = 0
for j in range(q):
    b, days = d[2 + 2 * n + 2 * j], d[3 + 2 * n + 2 * j]
    kind, rate = books[b - 1]
    fine = rate * days
    if kind == 2:
        fine = fine // 2
    elif kind >= 3:
        fine = fine + 40 if days > 0 else 0
        if kind == 4:
            fine = fine * 2
    bill = fine + 5 if fine else 0
    total += bill
    print(fine, bill)
print("total", total)
