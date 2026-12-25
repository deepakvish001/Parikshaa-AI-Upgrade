import sys


LOG = 17
SIZE = 1 << LOG


def pack_crates(events):
    cnt = [0] * (SIZE + 1)
    tot = [0] * (SIZE + 1)
    answers = []
    for kind, x in events:
        if kind != 3:
            step = 1 if kind == 1 else -1
            weight = x if kind == 1 else -x
            i = x
            while i <= SIZE:
                cnt[i] += step
                tot[i] += weight
                i += i & -i
            continue
        free, taken = x, 0
        while True:
            i = free if free < SIZE else SIZE
            k = s = 0
            while i:
                k += cnt[i]
                s += tot[i]
                i &= i - 1
            if k == 0:
                break
            if s <= free:
                taken += k
                free -= s
                break
            need = s - free
            pos = below = total = 0
            half = SIZE
            while half:
                j = pos + half
                if j <= SIZE and total + tot[j] < need:
                    pos = j
                    total += tot[j]
                    below += cnt[j]
                half >>= 1
            w = pos + 1
            left = (need - total + w - 1) // w
            taken += k - below - left
            free -= s - total - left * w  # viz: jump
        answers.append((taken, free))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    q = next(data)
    events = [(next(data), next(data)) for _ in range(q)]
    for taken, free in pack_crates(events):
        print(taken, free)


main()
