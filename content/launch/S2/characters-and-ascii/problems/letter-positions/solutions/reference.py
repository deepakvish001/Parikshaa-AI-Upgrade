import sys


def position_of(c):
    # Each group counts from its own first letter: 'a' or 'A' is 1, 'z' or 'Z' is 26.
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    return ord(c) - ord("A") + 1


def letter_positions(s):
    res = []
    for c in s:
        p = position_of(c)
        res.append(p)  # viz: pos
    return res


def main():
    s = sys.stdin.readline().strip()
    res = letter_positions(s)
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
