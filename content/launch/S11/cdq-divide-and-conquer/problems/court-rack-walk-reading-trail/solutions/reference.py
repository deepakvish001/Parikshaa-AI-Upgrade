import sys


def best_trail(v, r, w, c):
    # v, r, w: claim value, rack and marks of each file, in register order.
    n = len(v)
    racks = sorted(set(r))
    place = {x: i + 1 for i, x in enumerate(racks)}
    k = len(racks) + 1
    pos = [place[x] for x in r]
    total = w[:]
    none = -(1 << 60)
    low = [none] * k
    high = [none] * k
    claim = v.__getitem__

    def solve(lo, hi):
        if hi - lo <= 64:
            for i in range(lo, hi):
                top = total[i]
                vi = v[i]
                ri = r[i]
                wi = w[i]
                for j in range(lo, i):
                    if v[j] <= vi:
                        d = r[j] - ri
                        cand = total[j] + wi - c * (d if d > 0 else -d)
                        if cand > top:
                            top = cand
                total[i] = top  # viz: file
            return
        mid = (lo + hi) // 2
        solve(lo, mid)
        left = sorted(range(lo, mid), key=claim)
        p = 0
        have = mid - lo
        touched = []
        for i in sorted(range(mid, hi), key=claim):
            vi = v[i]
            while p < have and v[left[p]] <= vi:
                j = left[p]
                p += 1
                x = pos[j]
                walk = c * r[j]
                value = total[j] + walk
                while x < k:
                    if value > low[x]:
                        low[x] = value
                    x += x & -x
                x = k - pos[j]
                value = total[j] - walk
                while x < k:
                    if value > high[x]:
                        high[x] = value
                    x += x & -x
                touched.append(j)
            x = pos[i]
            a = none
            while x:
                if low[x] > a:
                    a = low[x]
                x &= x - 1
            x = k - pos[i]
            b = none
            while x:
                if high[x] > b:
                    b = high[x]
                x &= x - 1
            walk = c * r[i]
            cand = w[i] + max(a - walk, b + walk)
            if cand > total[i]:
                total[i] = cand
        for j in touched:
            x = pos[j]
            while x < k:
                low[x] = none
                x += x & -x
            x = k - pos[j]
            while x < k:
                high[x] = none
                x += x & -x
        solve(mid, hi)

    solve(0, n)
    return max(total)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, c = data[0], data[1]
    print(best_trail(data[2::3], data[3::3], data[4::3], c))


main()
