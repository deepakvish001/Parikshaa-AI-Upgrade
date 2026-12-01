import sys

# Mistake: after sorting, pairs each person with the NEXT one in the sorted order when they fit.
# Neighbours are close in weight, so 2 light people use up a boat that could have carried a
# heavy person: on 1 2 3 4 with limit 5 it uses 3 boats instead of 2.
data = sys.stdin.buffer.read().split()
n, cap = int(data[0]), int(data[1])
w = sorted(int(x) for x in data[2:2 + n])
boats, i = 0, 0
while i < n:
    if i + 1 < n and w[i] + w[i + 1] <= cap:
        i += 2
    else:
        i += 1
    boats += 1
print(boats)
