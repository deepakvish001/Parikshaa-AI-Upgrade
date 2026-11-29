import sys

sys.setrecursionlimit(20000)


def is_pal(s, i, j):
    # True if s[i .. j] reads the same both ways. s is not copied: only i and j change.
    # Base case: i >= j, zero or one letter is left, and that is always a palindrome.
    if i >= j:
        return True  # viz: base
    left_ch = s[i]
    right_ch = s[j]  # viz: pair
    if left_ch != right_ch:
        return False  # viz: differ
    # Leap of faith: the outer pair matches, so the answer is the answer for the inside part.
    return is_pal(s, i + 1, j - 1)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        ok = is_pal(w, 0, len(w) - 1)
        out.append("YES" if ok else "NO")  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
