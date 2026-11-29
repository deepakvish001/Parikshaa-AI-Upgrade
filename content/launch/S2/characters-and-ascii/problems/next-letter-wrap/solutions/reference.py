import sys


def next_letter(c):
    # Position 0..25, one step forward, and % 26 sends 'z' (25 + 1 = 26) back to 'a' (0).
    pos = ord(c) - ord("a")
    return chr(ord("a") + (pos + 1) % 26)


def shift_word(s):
    res = []
    for c in s:
        d = next_letter(c)
        res.append(d)  # viz: shift
    return "".join(res)


def main():
    s = sys.stdin.readline().strip()
    sys.stdout.write(shift_word(s) + "\n")


main()
