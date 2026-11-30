import sys

sys.setrecursionlimit(20000)


# Wrong: compares in lower case, so 'A' is counted when c is 'a'. The problem says
# capital and small letters are different stencils.
def count_from(s, i, c):
    if i == len(s):
        return 0
    here = 1 if s[i].lower() == c.lower() else 0
    return here + count_from(s, i + 1, c)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_from(data[1 + 2 * k], 0, data[2 + 2 * k])) for k in range(t)))
