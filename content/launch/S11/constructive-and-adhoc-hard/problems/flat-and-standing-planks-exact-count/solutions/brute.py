import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, m, h, r, c = data[1 + 5 * q:6 + 5 * q]
        size = n * m
        grid = ["#" if i == (r - 1) * m + c - 1 else "" for i in range(size)]
        failed = set()

        def go(used, flat):
            if used == (1 << size) - 1:
                return flat == h
            if (used, flat) in failed:
                return False
            p = 0
            while used >> p & 1:
                p += 1
            for step, sign, room in ((1, "-", p % m + 1 < m), (m, "|", p + m < size)):
                mask = 1 << p | 1 << (p + step)
                if room and not used & mask and go(used | mask, flat + (step == 1 and sign == "-")):
                    grid[p] = grid[p + step] = sign
                    return True
            failed.add((used, flat))
            return False

        if size % 2 == 1 and go(1 << ((r - 1) * m + c - 1), 0):
            for i in range(n):
                print("".join(grid[i * m:(i + 1) * m]))
        else:
            print(-1)


main()
