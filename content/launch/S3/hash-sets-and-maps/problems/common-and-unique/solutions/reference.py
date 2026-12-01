import sys

sa = set()
sb = set()
both, only_a, only_b = [], [], []
out = []


def line(ids):
    return " ".join(map(str, [len(ids)] + ids))


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # A set keeps each id once, so repeats disappear here.
    sa.update(map(int, data[2:2 + n]))
    sb.update(map(int, data[2 + n:2 + n + m]))
    for x in sa:
        if x in sb:
            both.append(x)   # viz: both
        else:
            only_a.append(x)   # viz: only-a
    for x in sb:
        if x not in sa:
            only_b.append(x)   # viz: only-b
    # A set has no order we can rely on: sort before printing.
    for ids in (both, only_a, only_b):
        ids.sort()
        out.append(line(ids))   # viz: line
    sys.stdout.write("\n".join(out) + "\n")


main()
