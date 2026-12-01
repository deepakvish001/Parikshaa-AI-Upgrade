import sys


# Wrong (too slow): repeats "build the reversed word, find the first place where it differs,
# fix that one pair" until the word equals its reverse. Each round costs O(n) and there can be
# n / 2 rounds, so a long word with many bad pairs takes O(n^2) steps.
def solve(w):
    s = list(w)
    changes = 0
    while s != s[::-1]:
        r = s[::-1]
        i = 0
        while s[i] == r[i]:
            i += 1
        j = len(s) - 1 - i
        small = min(s[i], s[j])
        s[i] = small
        s[j] = small
        changes += 1
    return str(changes) + " " + "".join(s)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(solve(data[1 + k]) for k in range(t)))
