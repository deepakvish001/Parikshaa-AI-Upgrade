import sys

# Wrong: builds 1 set of all the numbers first, then looks for each partner in it. A number x
# with x + x = T finds itself in the set, so the jodi {x, x} is counted even when only 1 card
# shows x.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
present = set(a)
jodis = 0
for x in present:
    if x <= t - x and (t - x) in present:
        jodis += 1
print(jodis)
