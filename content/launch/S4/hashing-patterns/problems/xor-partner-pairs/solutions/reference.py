import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    cnt = {}     # code -> how many badges so far carry it
    pairs = 0
    for i in range(n):
        need = a[i] ^ x          # the only code that pairs with a[i]
        pairs += cnt.get(need, 0)   # viz: look
        cnt[a[i]] = cnt.get(a[i], 0) + 1
    print(pairs)


main()
