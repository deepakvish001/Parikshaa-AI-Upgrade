import sys


# Wrong: the loop stops at len(s) - 2, so an x at the last index is never changed.
def replace_char(s, x, y):
    chars = list(s)
    for i in range(len(chars) - 1):
        if chars[i] == x:
            chars[i] = y
    return "".join(chars)


data = sys.stdin.read().split()
print(replace_char(data[0], data[1], data[2]))
