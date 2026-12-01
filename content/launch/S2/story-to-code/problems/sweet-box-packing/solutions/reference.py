import sys


def pack_orders(orders):
    # Big boxes first: as many boxes of 12 as fit, then one box of 6 if 6 are left,
    # then the last 0 to 5 sweets go into single boxes.
    result = []
    for i in range(len(orders)):
        n = orders[i]
        dozen = n // 12  # viz: dozen
        rest = n % 12
        half = rest // 6
        single = rest % 6  # viz: rest
        result.append((dozen, half, single, dozen + half + single))
    return result


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    orders = [int(x) for x in data[1:1 + t]]
    out = []
    for dozen, half, single, boxes in pack_orders(orders):
        out.append(f"{dozen} {half} {single} {boxes}")
    sys.stdout.write("\n".join(out) + "\n")


main()
