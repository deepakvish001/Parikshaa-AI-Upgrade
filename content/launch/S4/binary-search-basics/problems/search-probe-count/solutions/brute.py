import sys

sys.setrecursionlimit(10000)


# Brute force: follow the template on real sub-lists (slices). The middle of a part of length L is index (L - 1) // 2
# of that part, the same seat the template's lo + (hi - lo) // 2 picks.
def looks(part, x):
    if not part:
        return 0
    m = (len(part) - 1) // 2
    if part[m] == x:
        return 1
    if part[m] < x:
        return 1 + looks(part[m + 1:], x)
    return 1 + looks(part[:m], x)


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
print("\n".join(str(looks(a, int(data[2 + n + k]))) for k in range(q)))
