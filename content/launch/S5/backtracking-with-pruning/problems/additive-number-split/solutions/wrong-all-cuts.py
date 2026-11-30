import sys

sys.setrecursionlimit(10000)


def cut(pos, s, parts, found):
    # SLOW: tries every way to cut the rest of the string and checks the rules only
    # when the cutting is complete: up to 2^(n - 1) cuttings for one string.
    if pos == len(s):
        if len(parts) >= 3 and all(int(parts[i]) == int(parts[i - 1]) + int(parts[i - 2]) for i in range(2, len(parts))):
            found.append(list(parts))
            return True
        return False
    for end in range(pos + 1, len(s) + 1):
        piece = s[pos:end]
        if len(piece) > 1 and piece[0] == "0":
            break
        parts.append(piece)
        if cut(end, s, parts, found):
            return True
        parts.pop()
    return False


def find_split(s):
    found = []
    # The first number grows, then the second: the first good cutting found has the
    # smallest (length of first, length of second), because the rest is forced.
    if cut(0, s, [], found):
        return found[0]
    return None


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        parts = find_split(data[1 + q])
        if parts is None:
            out.append("NO")
        else:
            out.append("YES")
            out.append("+".join(parts))
    sys.stdout.write("\n".join(out) + "\n")


main()
