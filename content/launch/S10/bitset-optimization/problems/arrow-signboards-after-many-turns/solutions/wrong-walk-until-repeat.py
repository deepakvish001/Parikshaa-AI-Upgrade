import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    out = [0] * (n + 1)
    for i in range(m):
        out[data[3 + 2 * i]] |= 1 << data[4 + 2 * i]

    def step(boards):
        result = 0
        while boards:
            low = boards & -boards
            result |= out[low.bit_length() - 1]
            boards ^= low
        return result

    for j in range(q):
        s, k = data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]
        current, saved = 1 << s, 1 << s
        done, power, length = 0, 1, 0
        while done < k:
            current = step(current)
            done += 1
            length += 1
            if current == saved:
                k = done + (k - done) % length
            elif length == power:
                saved, power, length = current, power * 2, 0
        print(bin(current).count("1"))


main()
