import sys

# Bug: the teams are put in alphabetical order (team name as the first key) instead of the
# order in which each team first appears in the input.
data = sys.stdin.buffer.read().split()
n = int(data[0])
rows = [(data[2 + 3 * i].decode(), -int(data[3 + 3 * i]), data[1 + 3 * i].decode()) for i in range(n)]
order = sorted(range(n), key=lambda i: (rows[i][0], rows[i][1]))
sys.stdout.write("\n".join(rows[i][2] for i in order) + "\n")
