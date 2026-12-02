import sys

# Plainly correct: for each question, look at all 4 review days of every mistake and count
# the ones with l <= day <= r.
data = sys.stdin.read().split()
m, q = int(data[0]), int(data[1])
d = [int(x) for x in data[2:2 + m]]
out = []
for k in range(q):
    l, r = int(data[2 + m + 2 * k]), int(data[3 + m + 2 * k])
    cnt = 0
    for x in d:
        for off in (1, 3, 7, 21):
            if l <= x + off <= r:
                cnt += 1
    out.append(cnt)
print("\n".join(map(str, out)))
