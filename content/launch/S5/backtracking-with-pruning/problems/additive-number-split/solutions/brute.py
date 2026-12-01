import sys

sys.setrecursionlimit(10000)

# Brute force: cut off the next number in every possible length, shortest first, and check the
# sum rule the moment a number is cut (it does not use the fact that each later number is forced).
# The first complete cutting found has the shortest first number, then the shortest second.


def cut(pos, s, parts):
    if pos == len(s):
        return len(parts) >= 3
    for end in range(pos + 1, len(s) + 1):
        piece = s[pos:end]
        if len(piece) > 1 and piece[0] == "0":
            break
        if len(parts) >= 2 and int(piece) != int(parts[-1]) + int(parts[-2]):
            continue
        parts.append(piece)
        if cut(end, s, parts):
            return True
        parts.pop()
    return False


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    parts = []
    if cut(0, data[1 + q], parts):
        out.append("YES")
        out.append("+".join(parts))
    else:
        out.append("NO")
print("\n".join(out))
