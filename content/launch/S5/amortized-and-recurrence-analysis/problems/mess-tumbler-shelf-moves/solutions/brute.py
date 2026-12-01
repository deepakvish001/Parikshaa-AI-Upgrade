import sys

# Brute force: walk shelf by shelf. While the shelf is full and one more tumbler is still to come,
# move every tumbler (cap moves) to a shelf with k more slots.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, c, k = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    cap = c
    moves = 0
    while cap < n:
        moves += cap
        cap += k
    out.append(str(moves))
print("\n".join(out))
