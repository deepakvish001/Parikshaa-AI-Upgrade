import sys

# Plainly correct: build every order by choosing an unused name for each seat, then sort the
# list of orders. Python compares lists of strings in dictionary order, seat by seat.
data = sys.stdin.read().split()
n = int(data[0])
names = data[1:1 + n]
orders = []


def build(cur, used):
    if len(cur) == n:
        orders.append(list(cur))
        return
    for i in range(n):
        if not used[i]:
            used[i] = True
            cur.append(names[i])
            build(cur, used)
            cur.pop()
            used[i] = False


build([], [False] * n)
orders.sort()
lines = [" ".join(o) for o in orders]
lines.append(str(len(orders)))
print("\n".join(lines))
