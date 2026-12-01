import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    MASK = (1 << 64) - 1
    # u[i] is a[i] as its 64-bit two's-complement pattern, a number in 0..2^64 - 1
    u = [int(x) & MASK for x in data[1:1 + n]]
    ans = 0
    for b in range(64):   # bits are numbered from 0, the lowest bit
        cnt = sum((x >> b) & 1 for x in u)   # how many slips have bit b set
        if cnt == 0:
            continue
        rem = cnt % 3   # every tripled amount adds 0 or 3, so rem is bit b of the single amount
        ans |= rem << b   # viz: bit
    if ans >> 63:   # bit 63 is the sign bit: the pattern stands for ans - 2^64
        ans -= 1 << 64
    sys.stdout.write(f"{ans}\n")   # viz: done


main()
