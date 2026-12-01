import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        x, y, c = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
        # Bound 1: the total size x + 2y must fit into the cartons.
        by_space = (x + 2 * y + c - 1) // c
        # Bound 2: 1 carton takes at most c // 2 big packets.
        by_big = (y + c // 2 - 1) // (c // 2)                                  # viz: bounds
        # Both bounds are needed, and their maximum is always enough.
        boxes = max(by_space, by_big)
        out.append(str(boxes))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
