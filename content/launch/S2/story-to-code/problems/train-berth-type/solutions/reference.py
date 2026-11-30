import sys

# One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
TYPES = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"]
PARTNER = [3, 4, 5, 0, 1, 2, 7, 6]


def berth_type(b):
    pos = (b - 1) % 8  # viz: pos
    return TYPES[pos]


def facing_berth(b):
    pos = (b - 1) % 8
    start = b - pos  # viz: start
    facing = start + PARTNER[pos]  # viz: facing
    return facing


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    berths = [0] * q
    for i in range(q):
        berths[i] = int(data[1 + i])
    out = []
    for i in range(q):
        out.append(f"{berth_type(berths[i])} {facing_berth(berths[i])}")
    sys.stdout.write("\n".join(out) + "\n")


main()
