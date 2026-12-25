import sys


data = sys.stdin.read().split()
at = 1
for _ in range(int(data[0])):
    n, usual = int(data[at]), int(data[at + 1])
    at += 2
    bills = []
    for _ in range(n):
        p, r = data[at], data[at + 1]
        at += 2
        plates = 0 if p == "-" else int(p)
        rate = usual if r == "-" else int(r)
        bills.append(plates * rate)
    print(n, *bills)
