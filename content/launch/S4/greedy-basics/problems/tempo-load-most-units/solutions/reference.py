import sys


def main():
    data = sys.stdin.buffer.read().split()
    m, cap = int(data[0]), int(data[1])
    kinds = []
    for i in range(m):
        c, u = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        kinds.append((u, c))
    # The heaviest crates first: each slot of the tempo gets the most kilos it can.
    kinds.sort(reverse=True)
    left = cap  # free crate slots in the tempo
    total = 0  # Python ints never overflow; in C++ and Java this is 64-bit
    for u, c in kinds:
        if left == 0:
            break  # viz: full
        take = min(c, left)
        total += take * u
        left -= take  # viz: load
    sys.stdout.write(f"{total}\n")


main()
