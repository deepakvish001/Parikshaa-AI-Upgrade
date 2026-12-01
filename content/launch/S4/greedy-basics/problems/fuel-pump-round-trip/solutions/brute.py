import sys

# Plainly correct: try every start pump s = 1, 2, ..., n in order and drive the whole circle,
# checking that the tank never goes below 0. Print the first start that works, or -1.
data = sys.stdin.read().split()
n = int(data[0])
g = [int(x) for x in data[1:1 + n]]
c = [int(x) for x in data[1 + n:1 + 2 * n]]
answer = -1
for s in range(n):
    tank = 0
    ok = True
    for k in range(n):
        p = (s + k) % n
        tank += g[p] - c[p]
        if tank < 0:
            ok = False
            break
    if ok:
        answer = s + 1
        break
print(answer)
