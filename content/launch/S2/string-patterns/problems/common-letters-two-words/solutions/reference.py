import sys


def common_letters(a, b):
    # Two boxes of 26: in_a[c] says "letter c is somewhere in a", in_b[c] the same for b.
    # Repeats only set a box to True again. Then walk c from 0 to 25, so the answer comes out
    # in a-z order with every letter once.
    in_a = [False] * 26
    in_b = [False] * 26
    for ch in a:
        in_a[ord(ch) - ord("a")] = True
    for ch in b:
        in_b[ord(ch) - ord("a")] = True
    r = ""
    for c in range(26):
        if in_a[c] and in_b[c]:
            r += chr(ord("a") + c)  # viz: both
    if r == "":
        return "NONE"
    return r


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k]
        b = data[2 + 2 * k]
        answer = common_letters(a, b)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
