import sys


def main():
    data = sys.stdin.read().split()
    k, w = int(data[0]), data[1]
    h = "" if data[2] == "-" else data[2]
    mod = 1000000007
    m = len(w)

    def same(a, length, b):
        for t in range(length):
            if w[t] != b[a + t]:
                return False
        return True

    j = 0
    for i in range(len(h)):
        j = min(m, i + 1)
        while j > 0 and not same(i + 1 - j, j, h):
            j -= 1
        if j == m:
            print(0)
            return

    def value(n):
        total = 0
        for length in range(1, n + 1):
            if same(n - length, length, w):
                total = (total + pow(k, length, mod)) % mod
        return total

    print((value(m) - value(j)) % mod)


main()
