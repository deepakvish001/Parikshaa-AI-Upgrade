import sys

# Brute force: put every number together and sort them. The moves depend only on the list sizes,
# so simulate the rounds on the sizes alone.
data = sys.stdin.read().split()
k = int(data[0])
pos = 1
values = []
sizes = []
for _ in range(k):
    m = int(data[pos])
    values += [int(x) for x in data[pos + 1:pos + 1 + m]]
    sizes.append(m)
    pos += 1 + m
moves = 0
while len(sizes) > 1:
    nxt = [sizes[t] + sizes[t + 1] for t in range(0, len(sizes) - 1, 2)]
    moves += sum(nxt)
    if len(sizes) % 2 == 1:
        nxt.append(sizes[-1])
    sizes = nxt
print(" ".join(map(str, sorted(values))))
print(moves)
