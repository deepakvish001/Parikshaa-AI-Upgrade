import sys

# Plainly correct: keep id -> price in a dict and answer each question by looking at every
# item. O(q^2), fine for the small tests.
data = sys.stdin.read().split()
q = int(data[0])
price = {}
lines = []
pos = 1
for _ in range(q):
    op = data[pos]
    if op == "set":
        price[int(data[pos + 1])] = int(data[pos + 2])
        pos += 3
        continue
    pos += 1
    if not price:
        lines.append("NONE")
    elif op == "cheapest":
        lines.append(str(min(price, key=lambda i: (price[i], i))))
    else:
        lines.append(str(min(price, key=lambda i: (-price[i], i))))
print("\n".join(lines))
