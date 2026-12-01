import sys


def pack_orders(orders):
    # For every order, return a tuple (dozen, half, single, boxes): the boxes of 12,
    # the boxes of 6, the single boxes, and all the boxes together.
    result = []
    for i in range(len(orders)):
        # TODO: your code here
        result.append((0, 0, 0, 0))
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
