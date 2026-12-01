import sys


# Wrong: adds 1 to the code with no wrap, so 'z' (122) becomes '{' (123).
def next_letter(c):
    return chr(ord(c) + 1)


s = sys.stdin.readline().strip()
print("".join(next_letter(c) for c in s))
