import sys
import heapq


def external_sort(lines, m, f):
    # Return (number of merge passes, the sorted lines).
    runs = [sorted(lines[i:i + m]) for i in range(0, len(lines), m)]
    passes = 0
    while len(runs) > 1:
        merged = []
        for i in range(0, len(runs), f):
            group = runs[i:i + f]
            place = [0] * len(group)
            out = []
            for _ in range(sum(len(run) for run in group)):
                best = -1
                for j in range(len(group)):
                    if place[j] < len(group[j]) and (best < 0 or group[j][place[j]] < group[best][place[best]]):
                        best = j
                out.append(group[best][place[best]])
                place[best] += 1
            merged.append(out)
        runs = merged
        passes += 1  # viz: pass
    return passes, runs[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, f = data[:3]
    passes, ordered = external_sort(data[3:], m, f)
    print(passes)
    print(*ordered)


main()
