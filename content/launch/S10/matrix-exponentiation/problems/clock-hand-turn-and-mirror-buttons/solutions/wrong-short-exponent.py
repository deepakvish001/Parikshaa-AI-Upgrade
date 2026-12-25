import sys


MOD = 1000000007


def conv(a, b):
    # c[(i + j) % m] += a[i] * b[j], done with one big multiplication
    m = len(a)
    x = int.from_bytes(b"".join(v.to_bytes(10, "little") for v in a), "little")
    y = int.from_bytes(b"".join(v.to_bytes(10, "little") for v in b), "little")
    raw = (x * y).to_bytes(20 * m, "little")
    return [(int.from_bytes(raw[10 * i: 10 * i + 10], "little")
             + int.from_bytes(raw[10 * (i + m): 10 * (i + m) + 10], "little")) % MOD for i in range(m)]


def plus(a, b):
    return [(x + y) % MOD for x, y in zip(a, b)]


def flip(a):
    return a[:1] + a[:0:-1]


def hand_counts(m, s, n, buttons):
    # buttons holds (kind, d): kind 0 turns by d, kind 1 mirrors with d.
    turn, mirror = [0] * m, [0] * m
    for kind, d in buttons:
        (mirror if kind else turn)[d] += 1
    v = [int(x == s) for x in range(m)]
    e = n % (MOD - 1)
    while e:
        if e & 1:
            v = plus(conv(v, turn), conv(flip(v), mirror))  # viz: apply
        turn, mirror = (plus(conv(turn, turn), conv(flip(mirror), mirror)),
                        plus(conv(mirror, turn), conv(flip(turn), mirror)))  # viz: double
        e >>= 1
    return v


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, s, n, b = data[:4]
    buttons = [data[4 + 2 * i: 6 + 2 * i] for i in range(b)]
    print(*hand_counts(m, s, n, buttons))


main()
