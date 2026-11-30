import sys

# Wrong: assumes every name has three words. A two-word name like "priya nair" gives only two
# pieces, and unpacking them into three variables raises an error.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
out = []
for i in range(1, n + 1):
    first, middle, last = lines[i].split()
    out.append(last.upper() + " " + first[0].upper() + "." + middle[0].upper() + ".")
print("\n".join(out))
