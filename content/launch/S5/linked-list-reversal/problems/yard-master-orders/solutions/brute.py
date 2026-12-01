import sys

# Brute force: keep the rake as a Python list of coach numbers and reverse the slice for every order.
data = sys.stdin.read().split()
n, q, head = int(data[0]), int(data[1]), int(data[2])
nxt = [0] + [int(x) for x in data[3:3 + n]]
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
pos = 3 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    order[l - 1:r] = order[l - 1:r][::-1]
print(" ".join(map(str, order)))
