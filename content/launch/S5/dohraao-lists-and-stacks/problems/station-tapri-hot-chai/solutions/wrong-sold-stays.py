import sys

# Throws cold glasses away correctly, but forgets to take the SOLD glass off the tray,
# so the same glass is sold again to the next customer.


def main():
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    glasses = []
    head = 0
    out = []
    pos = 2
    for _ in range(n):
        kind, t = data[pos], int(data[pos + 1])
        pos += 2
        if kind == b"G":
            glasses.append(t)
        else:
            while head < len(glasses) and t - glasses[head] > h:
                head += 1
            out.append(str(glasses[head]) if head < len(glasses) else "-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
