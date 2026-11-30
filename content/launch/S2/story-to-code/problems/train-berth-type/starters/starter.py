import sys

# One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
TYPES = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"]
PARTNER = [3, 4, 5, 0, 1, 2, 7, 6]


def berth_type(b):
    # Return the type of berth b (1..72), for example "LB".
    # TODO: your code here
    return "LB"


def facing_berth(b):
    # Return the number of the berth that faces berth b, in the same block of 8.
    # TODO: your code here
    return 0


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
