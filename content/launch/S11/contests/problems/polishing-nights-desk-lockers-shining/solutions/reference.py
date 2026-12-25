import sys


# nights is a list of (l, r), asks a list of (a, b, k). Return the answer for each inspector.
def first_nights(n, nights, asks):
    m = len(nights)
    never = m + 1
    first = [never] * n
    jump = list(range(n + 2))
    for night, (l, r) in enumerate(nights, 1):
        x = l
        while True:
            while jump[x] != x:
                jump[x] = jump[jump[x]]
                x = jump[x]
            if x > r:
                break
            first[x - 1] = night  # viz: paint
            jump[x] = x + 1
    levels = []
    row = first
    for bit in range(never.bit_length() - 1, -1, -1):
        zeros = [0] * (n + 1)
        low, high = [], []
        for i, v in enumerate(row):
            if v >> bit & 1:
                high.append(v)
                zeros[i + 1] = zeros[i]
            else:
                low.append(v)
                zeros[i + 1] = zeros[i] + 1
        levels.append((bit, zeros, len(low)))
        row = low + high
    answers = []
    for a, b, k in asks:
        lo, hi, value = a - 1, b, 0
        for bit, zeros, count in levels:
            zl, zr = zeros[lo], zeros[hi]
            if k <= zr - zl:
                lo, hi = zl, zr
            else:
                k -= zr - zl
                value |= 1 << bit
                lo, hi = count + lo - zl, count + hi - zr
        answers.append(value if value <= m else -1)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    end = 3 + 2 * m
    nights = list(zip(data[3:end:2], data[4:end:2]))
    asks = list(zip(data[end::3], data[end + 1::3], data[end + 2::3]))
    print(*first_nights(n, nights, asks), sep="\n")


main()
