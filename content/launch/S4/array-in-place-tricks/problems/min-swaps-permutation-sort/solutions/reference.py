import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]   # p[i]: token of the passenger at position i + 1
    # A negative p[i] means "this passenger is already in a cycle we walked" (the sign is the mark).
    cycles = 0
    for i in range(n):
        if p[i] < 0:
            continue
        j = i
        while p[j] > 0:
            nxt = p[j] - 1   # the 0-based position where this passenger belongs
            p[j] = -p[j]   # viz: walk
            j = nxt
        cycles += 1   # viz: cycle
    # Each cycle of length L needs L - 1 swaps, so the total is n - cycles.
    sys.stdout.write(str(n - cycles) + "\n")


main()
