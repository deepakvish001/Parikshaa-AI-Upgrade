import sys

# Brute force: handle the two possible shapes as two separate cases.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
out = []
for i in range(1, n + 1):
    words = lines[i].split()
    if len(words) == 2:
        out.append(words[1].upper() + " " + words[0][0].upper() + ".")
    else:
        out.append(words[2].upper() + " " + words[0][0].upper() + "." + words[1][0].upper() + ".")
print("\n".join(out))
