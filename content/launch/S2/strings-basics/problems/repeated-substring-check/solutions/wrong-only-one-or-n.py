import sys


# Wrong: checks only two block lengths, 1 (one letter repeated) and n (the whole word),
# so "abab" gives 4 instead of 2.
def smallest_block(s):
    if all(ch == s[0] for ch in s):
        return 1
    return len(s)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(smallest_block(data[1 + k])) for k in range(t)))
