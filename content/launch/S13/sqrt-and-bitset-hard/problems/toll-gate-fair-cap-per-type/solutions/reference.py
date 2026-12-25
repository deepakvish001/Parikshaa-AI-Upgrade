import sys


def fair_caps(n, types, plans):
    # types[i] is the type of vehicle i + 1; a plan is (l, r, k). Return a list of (cap, vehicles through).
    q = len(plans)
    size = max(1, int(1.5 * n / q ** 0.5))

    def place(x):
        l, r, _ = plans[x]
        block = l // size
        return block, -r if block & 1 else r

    amount = [0] * (n + 1)
    level = [0] * (n + 260)
    part = [0] * ((n >> 8) + 2)
    answers = [None] * q
    left, right = 1, 0
    for x in sorted(range(q), key=place):
        l, r, k = plans[x]
        if l < left:
            for t in types[l - 1:left - 1]:
                f = amount[t] + 1
                amount[t] = f
                level[f] += 1
                part[f >> 8] += 1
            left = l
        if r > right:
            for t in types[right:r]:
                f = amount[t] + 1
                amount[t] = f
                level[f] += 1
                part[f >> 8] += 1
            right = r
        if l > left:
            for t in types[left - 1:l - 1]:
                f = amount[t]
                amount[t] = f - 1
                level[f] -= 1
                part[f >> 8] -= 1
            left = l
        if r < right:
            for t in types[r:right]:
                f = amount[t]
                amount[t] = f - 1
                level[f] -= 1
                part[f >> 8] -= 1
            right = r
        room = k
        b = 0
        while part[b] and part[b] <= room:
            room -= part[b]
            b += 1
        cap = max(b * 256 - 1, 0)
        while 0 < level[cap + 1] <= room:
            room -= level[cap + 1]
            cap += 1  # viz: raise
        while cap and not level[cap]:
            cap -= 1
        answers[x] = (cap, k - room)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    types = data[2:2 + n]
    rest = data[2 + n:]
    plans = list(zip(rest[::3], rest[1::3], rest[2::3]))
    print("\n".join(f"{cap} {through}" for cap, through in fair_caps(n, types, plans)))


main()
