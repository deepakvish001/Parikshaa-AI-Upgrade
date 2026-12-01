import sys

# Wrong (too slow): correct moves on a plain list, but each move searches for a, b and c
# with list.index and shifts the list with slicing: O(n) per move, about 10^5 * 4 * 10^4
# element steps on the large tests.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
order = list(range(1, n + 1))
pos = 2
for _ in range(m):
    a, b, c = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    i = order.index(a)
    j = order.index(b, i)
    block = order[i:j + 1]
    del order[i:j + 1]
    k = 0 if c == 0 else order.index(c) + 1
    order[k:k] = block
print(" ".join(map(str, order)))
