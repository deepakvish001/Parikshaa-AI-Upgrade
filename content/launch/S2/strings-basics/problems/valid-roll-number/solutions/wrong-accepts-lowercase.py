import sys


# Wrong: checks the branch with isalpha(), which is true for small letters too,
# so 23cs045 is called VALID although the branch must be in capital letters.
def is_valid_roll(s):
    if len(s) != 7:
        return False
    return s[0:2].isdigit() and s[2:4].isalpha() and s[4:7].isdigit()


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("VALID" if is_valid_roll(data[1 + k]) else "INVALID" for k in range(t)))
