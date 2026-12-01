import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    words = sorted(t.decode() for t in data[1:1 + n])
    # After sorting, equal words sit in 1 run; the length of a run is that word's count.
    pairs = []
    k = 0
    while k < n:
        j = k
        while j < n and words[j] == words[k]:
            j += 1
        pairs.append((words[k], j - k))   # viz: count
        k = j
    # More often first (-count), then the word in dictionary order.
    pairs.sort(key=lambda p: (-p[1], p[0]))   # viz: sort
    for w, c in pairs:
        out.append(f"{w} {c}")   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
