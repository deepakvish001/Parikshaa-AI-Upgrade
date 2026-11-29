import sys

# Wrong: keeps the best name and points per house, starting at "" and -1, and prints them for
# every house. A house with no students prints " -1" instead of NONE.
data = sys.stdin.buffer.read().split()
n, h = int(data[0]), int(data[1])
best_name = [""] * (h + 1)
best_pts = [-1] * (h + 1)
pos = 2
for _ in range(n):
    name, house, pts = data[pos].decode(), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    if pts > best_pts[house]:
        best_name[house] = name
        best_pts[house] = pts
out = [best_name[k] + " " + str(best_pts[k]) for k in range(1, h + 1)]
sys.stdout.write("\n".join(out) + "\n")
