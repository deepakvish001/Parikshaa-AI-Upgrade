import sys


# Wrong: two separate ifs instead of if / elif. A small letter becomes a capital in the
# first if, and then the second if sees a capital and turns it back.
def flip_letter(c):
    if "a" <= c <= "z":
        c = chr(ord(c) - 32)
    if "A" <= c <= "Z":
        c = chr(ord(c) + 32)
    return c


s = sys.stdin.readline().rstrip("\n")
print("".join(flip_letter(c) for c in s))
