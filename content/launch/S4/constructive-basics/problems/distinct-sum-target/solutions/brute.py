import sys

# Two plainly correct ways, both independent of the reference's bound formula:
# - when s is at most 300, an exhaustive search over increasing ticket numbers;
# - otherwise, choose the tickets from the smallest up: each ticket takes the smallest number
#   above the previous one that still lets the remaining tickets (all larger, all at most 10^9)
#   reach the rest of the total; if no number fits, there is no answer.
CAP = 10**9
sys.setrecursionlimit(10000)


def search(k, lo, rem, chosen):
    if k == 0:
        return rem == 0
    for v in range(lo, rem + 1):
        if v * k > rem:  # the k remaining tickets are all at least v
            break
        chosen.append(v)
        if search(k - 1, v + 1, rem - v, chosen):
            return True
        chosen.pop()
    return False


def greedy(n, s):
    chosen, prev, rem = [], 0, s
    for k in range(n, 0, -1):  # k tickets still to choose, this one included
        top = (CAP + CAP - (k - 2)) * (k - 1) // 2  # the k - 1 largest numbers
        v = max(prev + 1, rem - top)
        rest_min = (v + 1 + v + k - 1) * (k - 1) // 2  # v + 1 .. v + k - 1
        if v > CAP - (k - 1) or v + rest_min > rem:
            return None
        chosen.append(v)
        prev, rem = v, rem - v
    return chosen if rem == 0 else None


data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, s = int(data[2 * c - 1]), int(data[2 * c])
    if s <= 300:
        chosen = []
        ans = chosen if search(n, 1, s, chosen) else None
    else:
        ans = greedy(n, s)
    out.append("-1" if ans is None else " ".join(map(str, ans)))
print("\n".join(out))
