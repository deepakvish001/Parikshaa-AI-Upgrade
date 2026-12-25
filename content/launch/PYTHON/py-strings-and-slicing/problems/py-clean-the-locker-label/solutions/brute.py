import sys

t = sys.stdin.readline().strip()
while t and t[0] in ("#", "."):
    t = t[1:]
while t and t[len(t) - 1] in ("#", "."):
    t = t[: len(t) - 1]
got = ""
for ch in t:
    got += "-" if ch == "_" else ch
print(got)
