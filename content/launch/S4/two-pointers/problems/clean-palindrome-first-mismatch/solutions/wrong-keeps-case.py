import sys

# Mistake: compares the characters as they are, so 'T' and 't' count as different and a line
# like "TaT-tat" is called NO.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for i in range(1, t + 1):
    s = lines[i].rstrip("\r")
    l, r = 0, len(s) - 1
    answer = "YES"
    while l < r:
        if not s[l].isalnum():
            l += 1
        elif not s[r].isalnum():
            r -= 1
        elif s[l] != s[r]:
            answer = f"NO {l + 1} {r + 1}"
            break
        else:
            l += 1
            r -= 1
    out.append(answer)
print("\n".join(out))
