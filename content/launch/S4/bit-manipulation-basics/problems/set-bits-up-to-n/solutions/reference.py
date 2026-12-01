import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        total = 0
        b = 0
        while (1 << b) <= n:   # bits above the top bit of n are 0 on every page
            half = 1 << b   # counting from 0, bit b is 0 for half numbers, then 1 for half numbers
            full = (n + 1) >> (b + 1)   # whole cycles of length 2^(b+1) among 0..n
            rem = (n + 1) & ((half << 1) - 1)   # numbers left after the whole cycles
            ones = full * half + max(0, rem - half)   # pages with bit b set
            total += ones   # viz: bit
            b += 1
        out.append(total)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
