import sys

TYPES = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"]
PARTNER = [3, 4, 5, 0, 1, 2, 7, 6]


# Wrong: finds the facing box correctly but turns it into a berth number of the FIRST
# block (box + 1), forgetting the block's own start, so berth 12 is said to face berth 1.
def facing_berth(b):
    pos = (b - 1) % 8
    return PARTNER[pos] + 1


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    b = int(data[1 + i])
    out.append(f"{TYPES[(b - 1) % 8]} {facing_berth(b)}")
print("\n".join(out))
