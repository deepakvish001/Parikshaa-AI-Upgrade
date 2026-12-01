import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        # A move swaps an even and an odd neighbour, so 2 even weights never pass each
        # other, and neither do 2 odd ones: each kind keeps its order forever.
        ev = [x for x in a if x % 2 == 0]
        od = [x for x in a if x % 2 != 0]                                      # viz: split
        ev_ok = all(ev[i] <= ev[i + 1] for i in range(len(ev) - 1))
        od_ok = all(od[i] <= od[i + 1] for i in range(len(od) - 1))
        out.append("YES" if ev_ok and od_ok else "NO")                         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
