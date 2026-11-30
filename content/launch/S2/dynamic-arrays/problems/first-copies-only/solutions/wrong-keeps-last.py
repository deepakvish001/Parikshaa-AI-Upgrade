import sys


# Wrong: walks the list from the back, so the copy it meets first is the LAST copy.
# After reversing, every token sits at the place of its last copy, not its first.
def first_copies(v):
    seen = [False] * 1000001
    picked = []
    for i in range(len(v) - 1, -1, -1):
        x = v[i]
        if seen[x]:
            continue
        seen[x] = True
        picked.append(x)
    picked.reverse()
    return picked


data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
firsts = first_copies(v)
print(len(firsts))
print(" ".join(map(str, firsts)))
