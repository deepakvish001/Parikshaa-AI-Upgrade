import sys

s = list(sys.stdin.read().split()[0])
n = len(s)
for i in range(n - 1):
    top = max(s[i + 1:])
    if top > s[i]:
        j = n - 1
        while s[j] != top:
            j -= 1
        s[i], s[j] = s[j], s[i]
        break
print("".join(s))
