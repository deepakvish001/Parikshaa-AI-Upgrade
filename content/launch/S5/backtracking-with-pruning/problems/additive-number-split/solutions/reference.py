import sys

sys.setrecursionlimit(10000)


def follows(a, b, pos, s, parts):
    # a and b are the last two numbers; the next one is forced: it must be a + b.
    # Python integers have no size limit, so a + b is exact even with 30 digits.
    c = str(a + b)
    if not s.startswith(c, pos):
        return False  # viz: fail
    parts.append(c)  # viz: next
    if pos + len(c) == len(s):
        return True
    if follows(b, a + b, pos + len(c), s, parts):
        return True
    parts.pop()
    return False


def find_split(s):
    n = len(s)
    for l1 in range(1, n):
        # No leading zeros: a longer first number than "0" can never start with 0.
        if l1 > 1 and s[0] == "0":
            break
        for l2 in range(1, n - l1):
            # Bound: the third number is at least as long as the longer of the first two.
            if max(l1, l2) > n - l1 - l2:
                break
            if l2 > 1 and s[l1] == "0":
                break
            parts = [s[:l1], s[l1:l1 + l2]]  # viz: pair
            if follows(int(parts[0]), int(parts[1]), l1 + l2, s, parts):
                return parts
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
