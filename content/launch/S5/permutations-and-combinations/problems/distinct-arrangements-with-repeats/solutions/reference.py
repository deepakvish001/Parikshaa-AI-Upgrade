import sys

sys.setrecursionlimit(10000)


def build_arrangements(a, used, cur, out):
    # a is the sorted list of tiles. Adds to out every distinct way to finish cur
    # with the unused tiles, in dictionary order.
    if len(cur) == len(a):
        out.append("".join(cur))  # viz: found
        return
    for i in range(len(a)):
        if used[i]:
            continue
        if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
            continue  # viz: skip
        used[i] = True
        cur.append(a[i])
        build_arrangements(a, used, cur, out)
        cur.pop()
        used[i] = False


def main():
    s = sys.stdin.readline().strip()
    a = sorted(s)
    out = []
    build_arrangements(a, [False] * len(a), [], out)
    out.append(str(len(out)))
    sys.stdout.write("\n".join(out) + "\n")


main()
