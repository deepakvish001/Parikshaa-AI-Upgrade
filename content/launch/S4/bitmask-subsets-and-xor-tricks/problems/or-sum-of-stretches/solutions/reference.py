import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total = n * (n + 1) // 2   # the number of stretches
    mx = max(a)
    ans = 0
    b = 0
    # Bit b is in the OR of a stretch unless the stretch lies inside a run of boards that all
    # miss bit b. A run of L such boards holds L(L + 1) / 2 stretches. Bits above the largest
    # pattern are 0 everywhere and add nothing.
    while mx >> b:
        val = 1 << b
        zero = 0   # stretches with bit b off everywhere
        run = 0    # length of the current run of boards without bit b
        for x in a:
            if (x >> b) & 1:
                zero += run * (run + 1) // 2
                run = 0
            else:
                run += 1
        zero += run * (run + 1) // 2   # the run that reaches the last board
        lit = total - zero
        part = lit * val
        ans += part   # viz: bit
        b += 1
    print(ans)


main()
