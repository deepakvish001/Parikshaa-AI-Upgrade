import sys

# Plainly correct: for each query, walk the days from 1 to r, keep the running stock, and add
# it to the bill on the days l..r.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
c = [0] + [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    stock = 0
    bill = 0
    for day in range(1, r + 1):
        stock += c[day]
        if day >= l:
            bill += stock
    out.append(bill)
print("\n".join(map(str, out)))
