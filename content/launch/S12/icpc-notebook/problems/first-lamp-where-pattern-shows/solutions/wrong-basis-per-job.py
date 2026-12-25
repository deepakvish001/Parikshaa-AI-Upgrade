import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    rest = data[2 + n:]
    for k in range(q):
        l, x = rest[2 * k], rest[2 * k + 1]
        val = {}
        answer = 0 if x == 0 else -1
        i = l - 1
        while answer == -1 and i < n:
            v = a[i]
            while v:
                b = v.bit_length() - 1
                if b not in val:
                    val[b] = v
                    break
                v ^= val[b]
            y = x
            while y and y.bit_length() - 1 in val:
                y ^= val[y.bit_length() - 1]
            if y == 0:
                answer = i - l + 2
            i += 1
        print(answer)


main()
