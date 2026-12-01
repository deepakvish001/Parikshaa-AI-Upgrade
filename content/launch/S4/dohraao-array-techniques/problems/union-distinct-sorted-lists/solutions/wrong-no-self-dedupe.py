import sys

# Mistake: handles a value found in both lists (moves both pointers), but never skips a value
# repeated inside the same list. So 4 4 4 in list A counts as 3 different scores.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
i, j, count = 0, 0, 0
while i < n and j < m:
    if a[i] < b[j]:
        i += 1
    elif a[i] > b[j]:
        j += 1
    else:
        i += 1
        j += 1
    count += 1
count += (n - i) + (m - j)
print(count)
