import sys

t = sys.stdin.read().split()
n, b = int(t[0]), int(t[1])
names = t[2:2 + n]
done = 0
for s in t[2 + n:]:
    part = names[done:done + int(s)]
    done += int(s)
    print(" ".join(part) if part else "-")
rest = names[done:]
print(" ".join(rest) if rest else "-")
