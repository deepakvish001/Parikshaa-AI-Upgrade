import sys

# Bug (a tempting wrong greedy): each child gets 1 toffee plus 1 for every neighbour with
# fewer marks. It looks only 1 step away, but a rule can chain along the line: on 1 2 3 the
# third child must beat the second, who must beat the first, so 3 needs 3 toffees, not 2.
data = sys.stdin.buffer.read().split()
n = int(data[0])
m = [int(x) for x in data[1:1 + n]]
total = 0
for i in range(n):
    c = 1
    if i > 0 and m[i] > m[i - 1]:
        c += 1
    if i + 1 < n and m[i] > m[i + 1]:
        c += 1
    total += c
print(total)
