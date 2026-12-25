import sys


def lines_beaten(n, m, t, delay):
    # delay[x] holds the m delays of line x. Return the list of answers.
    chunk = 4096
    orders = []
    for month in range(m):
        column = [row[month] for row in delay]
        order = sorted(range(n), key=column.__getitem__, reverse=True)
        fresh = [True] * n
        for i in range(1, n):
            fresh[i] = column[order[i]] != column[order[i - 1]]
        orders.append(list(zip(order, fresh)))
    beaten = [0] * n
    need = 8 - t
    for low in range(0, n, chunk):
        high = min(n, low + chunk)
        full = (1 << (high - low)) - 1
        start = [full if need >> bit & 1 else 0 for bit in range(3)]
        later = []
        for order in orders:
            masks = [0] * n
            seen = shown = 0
            for y, fresh in order:
                if fresh:
                    shown = seen
                masks[y] = shown
                if low <= y < high:
                    seen |= 1 << (y - low)
            later.append(masks)
        for x, row in enumerate(zip(*later)):
            ones, twos, fours = start
            yes = 0
            for mask in row:
                carry = ones & mask  # viz: add
                ones ^= mask
                more = twos & carry
                twos ^= carry
                yes |= fours & more
                fours ^= more
            beaten[x] += yes.bit_count()
    return beaten


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, t = data[:3]
    delay = [data[3 + i * m:3 + (i + 1) * m] for i in range(n)]
    print("\n".join(map(str, lines_beaten(n, m, t, delay))))


main()
