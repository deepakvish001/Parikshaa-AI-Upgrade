import sys

# Bug: only tries a deletion in the second half. It keeps the first m letters as w
# and never considers that the extra letter may come early, as in xabcabc, where the
# first m letters xab are not w at all. It prints NO there instead of YES.


def one_off(w, longer):
    i = 0
    while i < len(w) and w[i] == longer[i]:
        i += 1
    return w[i:] == longer[i + 1:]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        ans = False
        if n % 2 == 1 and n >= 3:
            m = n // 2
            ans = one_off(s[:m], s[m:])
        out.append("YES" if ans else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
