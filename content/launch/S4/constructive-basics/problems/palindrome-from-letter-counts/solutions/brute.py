import sys

# Plainly correct for small totals: try every different arrangement of the letters (a DFS that
# picks the next letter from what is left) and print the first one that reads the same both ways.
# If no arrangement is a palindrome, print -1.


def search(c, cur, total):
    if len(cur) == total:
        s = "".join(cur)
        return s if s == s[::-1] else None
    for i in range(26):
        if c[i] > 0:
            c[i] -= 1
            cur.append(chr(97 + i))
            r = search(c, cur, total)
            cur.pop()
            c[i] += 1
            if r is not None:
                return r
    return None


data = sys.stdin.read().split()
t = int(data[0])
res = []
for k in range(t):
    c = [int(x) for x in data[1 + 26 * k:1 + 26 * k + 26]]
    r = search(c, [], sum(c))
    res.append(r if r is not None else "-1")
print("\n".join(res))
