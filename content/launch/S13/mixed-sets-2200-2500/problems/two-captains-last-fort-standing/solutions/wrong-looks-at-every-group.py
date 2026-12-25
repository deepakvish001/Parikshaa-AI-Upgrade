import sys


def last_store(blocks, orders):
    # blocks = [(sacks, count)], orders = [(letter, turns)] in the order of play. Return the last store.
    from heapq import heapify, heappop, heappush
    WALL = 10**12
    late = orders[::-1]
    values = sorted({sacks for sacks, _ in blocks})
    lo, hi = 0, len(values) - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        need = values[mid]
        # groups 0, 2, 4, ... are zeros and 1, 3, 5, ... are ones; walls of zeros stand at both ends
        size = [WALL]
        start = [1 - WALL]
        at = 1
        for sacks, count in blocks:
            if (sacks >= need) == len(size) % 2:
                size.append(count)
                start.append(at)
            else:
                size[-1] += count
            at += count
        if len(size) % 2:
            size[-1] += WALL
        else:
            size.append(WALL)
            start.append(at)
        g = len(size)
        before = list(range(-1, g - 1))
        after = list(range(1, g + 1))
        gone = [False] * g
        heaps = ([size[i] << 16 | i for i in range(2, g - 1, 2)], [size[i] << 16 | i for i in range(1, g, 2)])
        heapify(heaps[0])
        heapify(heaps[1])
        won = lost = 0
        for letter, turns in late:
            if letter == "A":
                won += turns  # viz: grow
                kind, shift = 0, won - lost
            else:
                lost += turns  # viz: shrink
                kind, shift = 1, lost - won
            heap, other = heaps[kind], heaps[1 - kind]
            heap = sorted(size[i] << 16 | i for i in range(1, g - 1) if i % 2 == kind and not gone[i])
            while heap and heap[0] >> 16 <= shift:
                item = heappop(heap)
                i = item & 65535
                if gone[i] or size[i] != item >> 16:
                    continue
                left, right = before[i], after[i]
                gone[i] = gone[right] = True
                size[left] += size[i] + size[right]
                after[left] = after[right]
                if after[left] < g:
                    before[after[left]] = left
                if size[left] < WALL // 2:
                    heappush(other, size[left] << 16 | left)
        i = 0
        while after[i] < g and start[after[i]] - (won if after[i] % 2 else lost) <= 1:
            i = after[i]
        if i % 2:
            lo = mid
        else:
            hi = mid - 1
    return values[lo]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    cut = 2 + 2 * m
    blocks = list(zip(map(int, data[2:cut:2]), map(int, data[3:cut:2])))
    orders = list(zip(data[cut::2], map(int, data[cut + 1::2])))
    print(last_store(blocks, orders))


main()
