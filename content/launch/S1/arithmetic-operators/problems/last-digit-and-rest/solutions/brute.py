# Works on the code as text: the last character is the shelf, the characters before it are the rack.
import sys

code = sys.stdin.read().split()[0]
last = code[-1]
rest = code[:-1]
if rest == "":
    rest = "0"
print(last, rest)
