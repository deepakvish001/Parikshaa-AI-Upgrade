import sys

# Bug: the key is (solved, penalty, name), so the sort puts the FEWEST solved first.
# The ranking comes out upside down for the first key.
data = sys.stdin.buffer.read().split()
n = int(data[0])
rows = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i].decode()) for i in range(n)]
rows.sort()
sys.stdout.write("\n".join(name for _, _, name in rows) + "\n")
