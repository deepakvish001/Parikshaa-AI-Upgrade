import heapq
import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q, k = int(data[0]), int(data[1])
    # cnt: tag -> posts so far (a hash map). Python has no ordered set, so the board is a
    # min-heap of (-count, tag): the smallest tuple is the most used tag, ties by the
    # alphabet. A new count pushes a new entry; the old entry of that tag stays in the heap
    # but is "stale" (its count is no longer the tag's count) and is skipped when popped.
    cnt = {}
    heap = []
    for i in range(q):
        w = data[2 + i].decode()
        if w != "?":
            c = cnt.get(w, 0) + 1
            cnt[w] = c
            heapq.heappush(heap, (-c, w))                                      # viz: count
            continue
        got = []
        while heap and len(got) < k:
            c, w2 = heapq.heappop(heap)
            if cnt[w2] == -c:
                got.append((c, w2))                                            # viz: pick
        for item in got:
            heapq.heappush(heap, item)
        if got:
            out.append(" ".join(f"{t} {-c}" for c, t in got))                  # viz: line
        else:
            out.append("EMPTY")                                                # viz: empty
    sys.stdout.write("\n".join(out) + "\n")


main()
