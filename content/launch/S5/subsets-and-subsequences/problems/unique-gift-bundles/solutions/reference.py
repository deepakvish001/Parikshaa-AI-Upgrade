import sys

sys.setrecursionlimit(10000)


def build_bundles(a, start, left, cur, out):
    # a is sorted. Adds to out every distinct way to finish cur with items from
    # a[start..] whose prices add up to exactly left, in dictionary order.
    if left == 0:
        out.append(" ".join(map(str, cur)))  # viz: found
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue  # viz: skip
        if a[i] > left:
            break  # viz: stop
        cur.append(a[i])
        build_bundles(a, i + 1, left - a[i], cur, out)
        cur.pop()


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = sorted(int(x) for x in data[2:2 + n])
    lines = []
    build_bundles(a, 0, k, [], lines)
    lines.append(str(len(lines)))
    sys.stdout.write("\n".join(lines) + "\n")


main()
