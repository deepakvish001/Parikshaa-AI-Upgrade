import sys

# Brute force: keep the train as a plain Python list and use list.insert.
# Finding coach x with index() is O(length), so this is O(n * q) in the worst case.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
head = int(data[2])
nxt = [0] + [int(v) for v in data[3:3 + n]]
train = []
cur = head
while cur != 0:
    train.append(cur)
    cur = nxt[cur]
for k in range(1, q + 1):
    x = int(data[2 + n + k])
    if x == 0:
        train.insert(0, n + k)
    else:
        train.insert(train.index(x) + 1, n + k)
print(" ".join(map(str, train)))
