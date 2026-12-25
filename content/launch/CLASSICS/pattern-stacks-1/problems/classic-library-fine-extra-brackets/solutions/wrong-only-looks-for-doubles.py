import re
import sys

s = sys.stdin.read().strip()
found = re.search(r"\([a-z]\)", s) or ("((" in s and "))" in s)
print("yes" if found else "no")
