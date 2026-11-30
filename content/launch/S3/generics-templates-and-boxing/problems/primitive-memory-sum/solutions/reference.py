import sys
from array import array

M = 10 ** 9 + 1   # the values are taken mod M, so they lie in 0..10^9
P = 10 ** 9 + 7   # the answer is taken mod P
out = []


def main():
    n, s, A, C = map(int, sys.stdin.buffer.read().split())
    # A Python list of 5 * 10^6 ints needs well over 64 MB (an object per value).
    # array("i") stores plain 4-byte ints, like int[] in Java: 20 MB.
    a = array("i", [0]) * n
    x = s
    for i in range(n):
        x = (A * x + C) % M
        a[i] = x   # viz: gen
    total = 0
    for i in range(n // 2):
        j = n - 1 - i
        total = (total + 2 * a[i] * a[j]) % P   # viz: pair
    if n % 2 == 1:
        total = (total + a[n // 2] * a[n // 2]) % P   # viz: middle
    out.append(total)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
