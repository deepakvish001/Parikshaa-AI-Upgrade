import sys

# Plainly correct, and a different idea from the reference: give everyone 1 toffee, then keep
# fixing broken rules (raise a child to 1 more than a lower-marked neighbour) until nothing
# breaks. Every raise is forced, so the first stable state is the least one. Slow on long
# falling runs, so it only checks the small groups.
data = sys.stdin.read().split()
n = int(data[0])
m = [int(x) for x in data[1:1 + n]]
c = [1] * n
changed = True
while changed:
    changed = False
    for i in range(n):
        if i > 0 and m[i] > m[i - 1] and c[i] <= c[i - 1]:
            c[i] = c[i - 1] + 1
            changed = True
        if i + 1 < n and m[i] > m[i + 1] and c[i] <= c[i + 1]:
            c[i] = c[i + 1] + 1
            changed = True
print(sum(c))
