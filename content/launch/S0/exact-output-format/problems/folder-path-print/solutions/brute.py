# Builds the path from its parts, adding each backslash by its character code.
import sys

name = sys.stdin.read().split()[0]
slash = chr(92)                     # chr(92) is one backslash
parts = ["D:", "Projects", name, "code"]
path = parts[0]
for part in parts[1:]:
    path = path + slash + part
sys.stdout.write(path + "\n")
