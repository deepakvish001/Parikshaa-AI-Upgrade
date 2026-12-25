import sys


def hiding_places(w, t, l, r):
    # Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
    blocks = []
    last = 0
    out = []
    for now, lo, hi in zip(t, l, r):
        step, last = now - last, now
        fresh = []
        for a, b in blocks:
            if a != 1:
                a += step
            if b != w:
                b -= step
            if a > b:
                continue
            if b >= lo - 1 and a <= hi + 1:
                lo, hi = min(lo, a), max(hi, b)
            else:
                fresh.append((a, b))
        fresh.append((lo, hi))
        blocks = fresh
        total = 0
        for a, b in blocks:
            total += b - a + 1
        out.append(w - total)
    return out
    keys = []
    block = {}
    dying = []
    base = 0
    rate = 0
    answer = []
    for i in range(len(t)):
        now = t[i]
        while dying and dying[0][0] <= now:
            _, key, born = heappop(dying)
            item = block.get(key)
            if item is None or item[2] != born:
                continue
            base -= item[3]
            rate -= item[4]
            del block[key]
            del keys[bisect_left(keys, key)]
        lo, hi = l[i], r[i]
        at = bisect_left(keys, lo - 1 - now)
        if at > 0:
            first = block[keys[at - 1]]
            right = w if first[1] is None else first[1] - now
            if right >= lo - 1:
                at -= 1
        while at < len(keys):
            key = keys[at]
            item = block[key]
            left = 1 if item[0] is None else item[0] + now
            if left > hi + 1:
                break
            right = w if item[1] is None else item[1] - now
            lo = min(lo, left)
            hi = max(hi, right)
            base -= item[3]
            rate -= item[4]
            del block[key]
            del keys[at]  # viz: merge
        a = None if lo == 1 else lo - now
        b = None if hi == w else hi + now
        size = (w if b is None else b) - (1 if a is None else a) + 1
        speed = (a is not None) + (b is not None)
        key = -(10**10) if a is None else a
        block[key] = (a, b, i, size, speed)
        keys.insert(at, key)
        base += size
        rate += speed
        if a is not None and b is not None:
            heappush(dying, ((b - a) // 2 + 1, key, i))
        elif a is not None:
            heappush(dying, (w - a + 1, key, i))
        elif b is not None:
            heappush(dying, (b, key, i))
        answer.append(w - (base - rate * now))  # viz: count
    return answer


def main():
    data = sys.stdin.read().split()
    w, q = int(data[0]), int(data[1])
    nums = [int(x) for x in data[2:]]
    print(*hiding_places(w, nums[0::3], nums[1::3], nums[2::3]))


from bisect import bisect_left
from heapq import heappop, heappush

main()
