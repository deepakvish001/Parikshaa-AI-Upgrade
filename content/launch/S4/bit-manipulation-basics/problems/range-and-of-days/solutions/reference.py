import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        shift = 0
        while l != r:   # a bit below the first difference flips somewhere in [l, r]
            l >>= 1
            r >>= 1
            shift += 1   # viz: shift
        ans = l << shift   # the common prefix, with shift zero bits put back
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
