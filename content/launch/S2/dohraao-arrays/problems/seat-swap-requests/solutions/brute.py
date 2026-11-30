import sys

# Brute force: for every request, build a whole new row seat by seat, taking each student from
# the seat they end up in after this one swap.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
row = data[2:2 + n]
pos = 2 + n
for _ in range(q):
    i, j = int(data[pos]), int(data[pos + 1])
    pos += 2
    new_row = []
    for seat in range(1, n + 1):
        if seat == i:
            new_row.append(row[j - 1])
        elif seat == j:
            new_row.append(row[i - 1])
        else:
            new_row.append(row[seat - 1])
    row = new_row
print(" ".join(row))
