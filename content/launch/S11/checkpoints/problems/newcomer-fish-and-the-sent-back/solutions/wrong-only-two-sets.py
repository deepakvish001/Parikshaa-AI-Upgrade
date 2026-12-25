import sys


def sent_back(c, groups, questions):
    k = len(c)
    full = 1 << k
    short = [0] * full
    for mask, amount in groups:
        short[mask] += amount
    for j in range(k):
        bit = 1 << j
        for base in range(0, full, 2 * bit):
            short[base + bit : base + 2 * bit] = map(add, short[base + bit : base + 2 * bit], short[base : base + bit])
    room = [0]
    for value in c:
        room += [r + value for r in room]
    short = list(map(sub, short, room))
    plain = short[:]
    for j in range(k):
        bit = 1 << j
        for base in range(0, full, 2 * bit):
            short[base : base + bit] = map(max, short[base : base + bit], short[base + bit : base + 2 * bit])  # viz: pull
    result = []
    for m, t in questions:
        result.append(max(0, plain[m] + t, plain[full - 1] + t))
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, g = data[0], data[1]
    c = data[3 : 3 + k]
    at = 3 + k
    end = at + 2 * g
    groups = list(zip(data[at:end:2], data[at + 1 : end : 2]))
    questions = list(zip(data[end::2], data[end + 1 :: 2]))
    print(*sent_back(c, groups, questions), sep="\n")


from operator import add, sub

main()
