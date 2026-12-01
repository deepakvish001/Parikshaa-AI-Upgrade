import sys


# Wrong: only checks that every letter of a appears somewhere in b. It never compares how many
# times, so aab and abb (and ab and abc) are called anagrams.
def is_anagram(a, b):
    for c in a:
        if c not in b:
            return False
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append("YES" if is_anagram(data[1 + 2 * k], data[2 + 2 * k]) else "NO")
print("\n".join(out))
