import sys

# Plainly correct, no theory: try every amount from 1 up to a far limit, c[m-1]^2 + c[m-1]
# (much bigger than the bound the reference uses). For each amount run the rule by hand and
# find the fewest tokens with a plain DP. Print the first amount where the rule loses.
data = sys.stdin.read().split()
m = int(data[0])
c = [int(t) for t in data[1:1 + m]]
far = c[-1] * c[-1] + c[-1]
fewest = [0] * (far + 1)
answer = -1
for x in range(1, far + 1):
    fewest[x] = 1 + min(fewest[x - v] for v in c if v <= x)
    left, used = x, 0
    for v in reversed(c):  # the rule: as many of the largest token as fit, then the next
        used += left // v
        left %= v
    if used > fewest[x]:
        answer = x
        break
print(answer)
