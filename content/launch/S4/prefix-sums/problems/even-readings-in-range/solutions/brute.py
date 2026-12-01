import sys

# Plainly correct: for every query, look at each reading of hours l..r and count the even ones.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    cnt = 0
    for i in range(l - 1, r):
        if a[i] % 2 == 0:
            cnt += 1
    print(cnt)
