import sys

sys.setrecursionlimit(10000)


def move_plates(n, src, dst, via, moves):
    # Base case: a single plate goes straight from src to dst.
    if n == 1:
        moves.append("plate 1: " + src + " -> " + dst)  # viz: base
        return 1
    # Leap of faith: move_plates(n - 1, ...) moves the n - 1 smaller plates correctly.
    # 1. Park the n - 1 smaller plates on the helper shelf.
    first = move_plates(n - 1, src, via, dst, moves)
    # 2. Plate n is now alone on src, and dst is empty: move it.
    moves.append("plate " + str(n) + ": " + src + " -> " + dst)  # viz: big
    # 3. Bring the n - 1 plates from the helper onto plate n.
    second = move_plates(n - 1, via, dst, src, moves)
    total = first + 1 + second  # viz: done
    return total


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + 3 * q])
        src = data[2 + 3 * q]
        dst = data[3 + 3 * q]
        via = "ABC".replace(src, "").replace(dst, "")
        moves = []
        count = move_plates(n, src, dst, via, moves)
        out.append(str(count))
        out.extend(moves)
    sys.stdout.write("\n".join(out) + "\n")


main()
