import sys

# Mistake: forgets the "at most 2 people" rule. After the heaviest boards, it keeps adding the
# lightest people while the weight fits, so 3 or more light people share a boat.
data = sys.stdin.buffer.read().split()
n, cap = int(data[0]), int(data[1])
w = sorted(int(x) for x in data[2:2 + n])
l, r = 0, n - 1
boats = 0
while l <= r:
    load = w[r]
    r -= 1
    while l <= r and load + w[l] <= cap:
        load += w[l]
        l += 1
    boats += 1
print(boats)
