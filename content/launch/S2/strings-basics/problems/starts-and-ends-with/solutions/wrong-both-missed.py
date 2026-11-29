import sys


def starts_with(w, p):
    return len(p) <= len(w) and w[:len(p)] == p


def ends_with(w, p):
    return len(p) <= len(w) and w[len(w) - len(p):] == p


# Wrong: checks START first and stops there, so a piece at both ends is reported as START, never BOTH.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w, p = data[1 + 2 * k], data[2 + 2 * k]
    if starts_with(w, p):
        out.append("START")
    elif ends_with(w, p):
        out.append("END")
    else:
        out.append("NONE")
print("\n".join(out))
