import sys


def flip_letter(c):
    # Check the group first. Only letters change; everything else comes back as it is.
    if "a" <= c <= "z":
        return chr(ord(c) - ord("a") + ord("A"))
    if "A" <= c <= "Z":
        return chr(ord(c) - ord("A") + ord("a"))
    return c


def flip_line(s):
    res = []
    for c in s:
        d = flip_letter(c)
        res.append(d)  # viz: flip
    return "".join(res)


def main():
    s = sys.stdin.readline().rstrip("\n")
    sys.stdout.write(flip_line(s) + "\n")


main()
