import sys

name = sys.stdin.read().split()[0]
# a raw string r"..." keeps both backslashes, so the output has \\ in it
print(r"D:\\Projects\\" + name + r"\\code")
