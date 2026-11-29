import sys

fwd = {}
back = {}
out = []


def same_shape(s, t):
    # fwd: letter of s -> letter of t; back: letter of t -> letter of s.
    fwd.clear()
    back.clear()
    for i in range(len(s)):
        a, b = s[i], t[i]
        if fwd.get(a, b) != b or back.get(b, a) != a:
            return False
        fwd[a] = b
        back[b] = a   # viz: link
    return True


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    for j in range(q):
        s, t = data[1 + 2 * j], data[2 + 2 * j]
        out.append("YES" if same_shape(s, t) else "NO")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
