import sys

# WRONG: starts the walk at flag 0. In Python s[0 - 1] is s[-1], the LAST flag, so flag 0
# is compared with the far end of the line as if the line were a circle. A line of 1 flag
# "matches itself" and gets 1 repaint, and so does any line whose first and last flags match.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    s = list(data[pos + 1].decode())
    pos += 2
    changes = 0
    for i in range(n):
        if s[i] == s[i - 1]:
            s[i] = "*"
            changes += 1
    out.append(str(changes))
sys.stdout.write("\n".join(out) + "\n")
