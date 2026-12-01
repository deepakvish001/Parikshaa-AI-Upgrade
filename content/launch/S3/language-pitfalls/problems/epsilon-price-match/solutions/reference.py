import sys

LIM = 1000000
cnt = [0] * LIM


def paise(s):
    # "149.5" -> 14950, "149.05" -> 14905, "149" -> 14900. Pure text work: no float ever.
    whole, _, frac = s.partition(b".")
    return int(whole) * 100 + (int((frac + b"0")[:2]) if frac else 0)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    target = paise(data[1])
    # cnt[p] = how many earlier items cost exactly p paise. Each item pairs with every earlier
    # item that costs target - x. Python ints never overflow; in C++ and Java ans is 64-bit.
    ans = 0
    for i in range(n):
        s = data[2 + i].decode()
        x = paise(data[2 + i])                                                 # viz: read
        need = target - x
        found = cnt[need] if 0 < need < LIM else 0
        ans += found                                                           # viz: look
        cnt[x] += 1
    sys.stdout.write(f"{ans}\n")


main()
