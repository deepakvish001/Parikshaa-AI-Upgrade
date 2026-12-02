import sys

# Plainly correct: for each target, try every contest i from 1 and check that the rating
# after i and after every later contest is at least t.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
rating = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    t = int(data[2 + n + k])
    ans = -1
    for i in range(n):
        if all(x >= t for x in rating[i:]):
            ans = i + 1
            break
    out.append(ans)
print("\n".join(map(str, out)))
