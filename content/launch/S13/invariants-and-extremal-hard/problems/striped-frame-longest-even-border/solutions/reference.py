import sys
from heapq import heappush, heapreplace, heappop


def even_frames(sticks, queries):
    # Return a list: the best frame length for every query (l, r), 0 when there is none.
    n = len(sticks)
    INF = 1 << 60
    total, odds = [0], [0]
    for x in sticks:
        total.append(total[-1] + x)
        odds.append(odds[-1] + (x & 1))
    # big: position-coded maximum of a range, small: the smallest odd stick of a range
    big = [[x * n + i for i, x in enumerate(sticks)]]
    small = [[x if x & 1 else INF for x in sticks]]
    half = 1
    while 2 * half <= n:
        big.append(list(map(max, big[-1], big[-1][half:])))
        small.append(list(map(min, small[-1], small[-1][half:])))
        half *= 2
    answer = []
    for l, r in queries:
        l -= 1
        level = (r - l).bit_length() - 1
        odd = min(small[level][l], small[level][r - (1 << level)])
        length, odd_left = total[r] - total[l], odds[r] - odds[l]
        heap = [(-max(big[level][l], big[level][r - (1 << level)]), l, r)]
        best = 0
        while heap:
            code, a, b = heap[0]
            top, at = divmod(-code, n)  # viz: look
            cut = odd if length & 1 else 0
            if top < length - top - cut and not (cut == top and odd_left == 1):
                best = length - cut
                break
            length -= top
            odd_left -= top & 1
            heappop(heap)
            if a < at:
                k = (at - a).bit_length() - 1
                row = big[k]
                heappush(heap, (-max(row[a], row[at - (1 << k)]), a, at))
            if at + 1 < b:
                k = (b - at - 1).bit_length() - 1
                row = big[k]
                heappush(heap, (-max(row[at + 1], row[b - (1 << k)]), at + 1, b))
        answer.append(best)
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    print(*even_frames(data[2:2 + n], list(zip(rest[0::2], rest[1::2]))), sep="\n")


main()
