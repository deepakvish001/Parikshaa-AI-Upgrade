import sys

sys.setrecursionlimit(10000)


# Wrong: in the second call the helper and the target are swapped, so the n - 1 plates
# go from the helper back to src instead of onto plate n at dst. The count is still right.
def move_plates(n, src, dst, via, moves):
    if n == 1:
        moves.append("plate 1: " + src + " -> " + dst)
        return 1
    first = move_plates(n - 1, src, via, dst, moves)
    moves.append("plate " + str(n) + ": " + src + " -> " + dst)
    second = move_plates(n - 1, via, src, dst, moves)
    return first + 1 + second


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + 3 * q])
    src = data[2 + 3 * q]
    dst = data[3 + 3 * q]
    via = "ABC".replace(src, "").replace(dst, "")
    moves = []
    out.append(str(move_plates(n, src, dst, via, moves)))
    out.extend(moves)
print("\n".join(out))
