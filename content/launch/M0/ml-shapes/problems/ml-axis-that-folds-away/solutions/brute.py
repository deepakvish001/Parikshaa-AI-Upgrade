import sys


def shape_after_sum(shape, axis, keep):
    out = []
    from_end = -len(shape)
    for i, places in enumerate(shape):
        if i == axis or from_end + i == axis:
            if keep:
                out.append(1)
        else:
            out.append(places)
    return out


def show(shape):
    if len(shape) == 1:
        return "(%d,)" % shape[0]
    return "(" + ",".join(str(s) for s in shape) + ")"


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        d, axis, keep = data[at:at + 3]
        at += 3
        print(show(shape_after_sum(data[at:at + d], axis, keep == 1)))
        at += d


main()
