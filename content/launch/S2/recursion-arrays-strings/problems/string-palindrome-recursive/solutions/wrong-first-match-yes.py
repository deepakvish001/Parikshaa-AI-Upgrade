import sys

sys.setrecursionlimit(20000)


# Wrong: when the outer pair matches it answers YES at once, without checking the inside.
# "abca" has a == a on the outside and b != c inside, but this says YES.
def is_pal(s, i, j):
    if i >= j:
        return True
    if s[i] == s[j]:
        return True
    return False


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("YES" if is_pal(w, 0, len(w) - 1) else "NO" for w in data[1:1 + t]))
