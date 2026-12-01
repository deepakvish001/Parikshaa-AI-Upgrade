import sys

# Mistake: skips only spaces. Commas, dots and other punctuation are compared like letters, so
# "Raja, jar!" is called NO although its letters read the same both ways.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for i in range(1, t + 1):
    s = lines[i].rstrip("\r")
    l, r = 0, len(s) - 1
    answer = "YES"
    while l < r:
        if s[l] == " ":
            l += 1
        elif s[r] == " ":
            r -= 1
        elif s[l].lower() != s[r].lower():
            answer = f"NO {l + 1} {r + 1}"
            break
        else:
            l += 1
            r -= 1
    out.append(answer)
print("\n".join(out))
