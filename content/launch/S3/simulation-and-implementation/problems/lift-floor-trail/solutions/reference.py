import sys

stops = []      # every stop, in order


def main():
    data = sys.stdin.buffer.read().split()
    pos, b = int(data[0]), int(data[1])
    direction = 1          # +1 = up, -1 = down; the lift starts going up
    dist = 0
    p = 2
    for _ in range(b):
        k = int(data[p])
        levels = sorted(set(int(v) for v in data[p + 1:p + 1 + k]))
        p += 1 + k
        here = [v for v in levels if v == pos]
        above = [v for v in levels if v > pos]            # nearest first
        below = [v for v in levels if v < pos][::-1]      # nearest first
        order = here + (above + below if direction == 1 else below + above)
        for v in order:
            if (v - pos) * direction < 0:
                direction = -direction                                         # viz: turn
            dist += abs(v - pos)
            pos = v
            stops.append(v)                                                    # viz: stop
    sys.stdout.write(str(dist) + "\n" + " ".join(map(str, stops)) + "\n")


main()
