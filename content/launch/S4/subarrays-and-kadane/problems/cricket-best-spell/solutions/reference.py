import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]
    # Overs are 1-based: over i is v[i - 1]. cur is the best total of a block that ends on the
    # current over, and s is where that block starts. The best starts at over 1 alone, not at 0.
    cur, s = v[0], 1
    best, bl, br = v[0], 1, 1  # viz: first
    for i in range(2, n + 1):
        x = v[i - 1]
        if cur < 0:
            # The block so far only drags us down: start fresh at over i, and move s too.
            cur, s = x, i  # viz: fresh
        else:
            # cur >= 0: carrying on never hurts, and on a 0 it keeps the earlier start.
            cur += x  # viz: extend
        if cur > best:  # strictly larger: on a tie the earlier block stays
            best, bl, br = cur, s, i  # viz: better
    sys.stdout.write(f"{best} {bl} {br}\n")


main()
