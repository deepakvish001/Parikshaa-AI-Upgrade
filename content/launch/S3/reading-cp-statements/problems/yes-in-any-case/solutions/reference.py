import sys

out = []


def one_off(w, longer):
    # True if deleting exactly 1 letter of longer (1 letter longer than w) gives w.
    # Walk to the first difference; that letter is the one to delete.
    i = 0
    while i < len(w) and w[i] == longer[i]:
        i += 1
    return w[i:] == longer[i + 1:]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        s = data[pos + 1].decode()
        pos += 2
        ans = False
        # After exactly 1 deletion the length is n - 1 = 2m with m >= 1, so n is odd and at least 3.
        if n % 2 == 1 and n >= 3:
            m = n // 2
            # The deleted letter is at index m or later: the first m letters stay as w.
            left_ok = one_off(s[:m], s[m:])                                    # viz: keep-left
            # The deleted letter is at index m or earlier: the last m letters stay as w.
            right_ok = one_off(s[m + 1:], s[:m + 1])                           # viz: keep-right
            ans = left_ok or right_ok
        out.append("YES" if ans else "NO")                                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
