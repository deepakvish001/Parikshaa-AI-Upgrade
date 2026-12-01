import sys

sys.setrecursionlimit(20000)


def count_from(s, i, c):
    # How many times c appears in s[i ..]. Capital and small letters are different.
    # Base case: i == len(s), nothing is left, so the count is 0.
    if i == len(s):
        return 0  # viz: base
    here = 1 if s[i] == c else 0  # viz: look
    # Leap of faith: count_from(s, i + 1, c) counts c in the rest. Add this letter's 0 or 1.
    rest = count_from(s, i + 1, c)
    return here + rest


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + 2 * k].decode()
        c = data[2 + 2 * k].decode()
        total = count_from(w, 0, c)
        out.append(str(total))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
