import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = [int(x) for x in open(sys.argv[1]).read().split()]
    k = data[0]
    a = data[1:k + 1]
    b = data[k + 1:2 * k + 1]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if want[0] == "-1":
        if out != ["-1"]:
            fail("expected -1")
        return
    best = int(want[0])
    if not out or not all(w.isdigit() and len(w) < 10 for w in out):
        fail("expected a list of moves")
    m = int(out[0])
    if len(out) != m + 1:
        fail("the number of bins does not match m")
    if m > best:
        fail("more moves than needed")
    # value of bin i after t moves is have[i] - t
    have = list(a)
    low = sorted(range(k), key=lambda i: have[i])
    import heapq
    heap = [(have[i], i) for i in low]
    heapq.heapify(heap)
    for t, word in enumerate(out[1:]):
        p = int(word) - 1
        if not 0 <= p < k:
            fail("bad bin number")
        while heap[0][0] != have[heap[0][1]]:
            heapq.heappop(heap)
        first = heapq.heappop(heap)
        second = None
        if first[1] == p:
            while heap[0][0] != have[heap[0][1]]:
                heapq.heappop(heap)
            second = heap[0]
        least = first[0] if second is None else second[0]
        heapq.heappush(heap, first)
        if least - t < 1:
            fail("a move takes from an empty bin")
        have[p] += k
        heapq.heappush(heap, (have[p], p))
    if any(have[i] - m != b[i] for i in range(k)):
        fail("the bins do not match b at the end")
    if m < best:
        fail("fewer moves than the reference found")


main()
