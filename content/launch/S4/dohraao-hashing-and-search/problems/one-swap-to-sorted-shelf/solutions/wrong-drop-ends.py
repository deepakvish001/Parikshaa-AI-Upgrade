import sys

# Mistake: finds the first place where the price drops and the last place where it drops,
# swaps the left tin of the first drop with the right tin of the last drop, and tests.
# With equal prices the misplaced tin can be the FIRST of a run of equal prices, not the last,
# so it swaps the wrong tin and prints -1.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
drops = [k for k in range(n - 1) if p[k] > p[k + 1]]
if not drops:
    print("0 0")
else:
    i, j = drops[0], drops[-1] + 1
    p[i], p[j] = p[j], p[i]
    if all(p[k] <= p[k + 1] for k in range(n - 1)):
        print(i + 1, j + 1)
    else:
        print(-1)
