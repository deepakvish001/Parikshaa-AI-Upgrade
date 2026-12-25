import sys


M = 998244353


def multiply(x, y):
    columns = list(zip(*y))
    return [[sum(a * b for a, b in zip(row, col)) % M for col in columns] for row in x]


def night_totals(D, A, fixed):
    S = 2 * A + 1
    kind = [0] + [1] * A + [2] * A
    step = [[0] * S for _ in range(S)]
    for i in range(S):
        step[i][0] = 1
    step[0][1] = step[0][A + 1] = 1
    for k in range(1, A):
        step[k][k + 1] = 1
        step[k][A + k + 1] = 1
        step[A + k][A + k + 1] = 1
    night = [[step[i][j] if kind[j] == 2 else 0 for j in range(S)] for i in range(S)]
    blocks = [(step, night)]
    for _ in range(59):
        P, Q = blocks[-1]
        left, right = multiply(P, Q), multiply(Q, P)
        blocks.append((multiply(P, P), [[(a + b) % M for a, b in zip(u, v)] for u, v in zip(left, right)]))
    count = [1] + [0] * (S - 1)
    total = [0] * S

    def jump(days):
        nonlocal count, total
        for bit in range(days.bit_length()):
            if days >> bit & 1:
                P, Q = blocks[bit]
                total = [(a + b) % M for a, b in zip(multiply([total], P)[0], multiply([count], Q)[0])]
                count = multiply([count], P)[0]  # viz: jump

    at = 0
    for day, wanted in sorted(fixed):
        jump(day - 1 - at)
        count = multiply([count], step)[0]
        total = multiply([total], step)[0]
        count = [c if kind[j] == wanted else 0 for j, c in enumerate(count)]  # viz: fix
        total = [t if kind[j] == wanted else 0 for j, t in enumerate(total)]
        if wanted == 2:
            total = [(t + c) % M for t, c in zip(total, count)]
        at = day
    jump(D - at)
    return sum(count) % M, sum(total) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    fixed = list(zip(data[3::2], data[4::2]))
    print(*night_totals(data[0], data[1], fixed))


main()
