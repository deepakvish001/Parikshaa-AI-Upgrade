import sys
import heapq


def external_sort(lines, m, f):
    # Return (number of merge passes, the sorted lines).
    runs = [sorted(lines[i:i + m]) for i in range(0, len(lines), m)]
    passes = 0
    while len(runs) > 1:
        merged = []
        for i in range(0, len(runs), f):
            run = list(heapq.merge(*runs[i:i + f]))
            merged.append(run)  # viz: merge
        runs = merged
        passes += 1  # viz: pass
    count, passes = max(1, len(lines) // m), 0
    while count > 1:
        count = (count + f - 1) // f
        passes += 1
    return passes, runs[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, f = data[:3]
    passes, ordered = external_sort(data[3:], m, f)
    print(passes)
    print(*ordered)


main()
