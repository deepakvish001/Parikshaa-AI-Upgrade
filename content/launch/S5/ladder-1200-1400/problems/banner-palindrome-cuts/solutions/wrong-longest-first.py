import sys


def is_mirror(s, lo, hi):
    while lo < hi:
        if s[lo] != s[hi]:
            return False
        lo += 1
        hi -= 1
    return True


# Wrong: tries the LONGEST next piece first, so the same ways come out in the reverse order.
def place(s, start, pieces, ways):
    if start == len(s):
        ways.append(" ".join(pieces))
        return
    for end in range(len(s) - 1, start - 1, -1):
        if is_mirror(s, start, end):
            pieces.append(s[start:end + 1])
            place(s, end + 1, pieces, ways)
            pieces.pop()


s = sys.stdin.read().split()[0]
ways = []
place(s, 0, [], ways)
print(len(ways))
for w in ways:
    print(w)
