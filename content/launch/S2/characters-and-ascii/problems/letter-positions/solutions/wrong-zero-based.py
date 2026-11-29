import sys


# Wrong: forgets the + 1, so the positions run from 0 to 25 instead of 1 to 26.
def position_of(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a")
    return ord(c) - ord("A")


s = sys.stdin.readline().strip()
print(" ".join(str(position_of(c)) for c in s))
