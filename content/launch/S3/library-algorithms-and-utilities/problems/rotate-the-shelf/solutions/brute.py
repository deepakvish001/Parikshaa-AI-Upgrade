import sys

# Plainly correct: move 1 book at a time, k % n times, and reverse by swapping from both ends.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
shelf = [int(t) for t in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    op = data[pos]
    if op == "rev":
        l, r = int(data[pos + 1]) - 1, int(data[pos + 2]) - 1
        pos += 3
        while l < r:
            shelf[l], shelf[r] = shelf[r], shelf[l]
            l += 1
            r -= 1
    else:
        k = int(data[pos + 1]) % n
        pos += 2
        for _ in range(k):
            if op == "rotl":
                shelf.append(shelf.pop(0))
            else:
                shelf.insert(0, shelf.pop())
print(" ".join(map(str, shelf)))
