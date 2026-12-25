import sys
import math


def total_beat(s):
    step, link, length, first, beat = [{}], [-1], [0], [-1], [0]
    last = 0
    for place, ch in enumerate(s):
        cur = len(step)
        step.append({})
        link.append(0)
        length.append(length[last] + 1)
        first.append(place)
        beat.append(0)
        p = last
        while p >= 0 and ch not in step[p]:
            step[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = step[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = len(step)
                step.append(dict(step[q]))
                link.append(link[q])
                length.append(length[p] + 1)
                first.append(-1)
                beat.append(0)
                while p >= 0 and step[p].get(ch) == q:
                    step[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur
    buckets = [[] for _ in range(len(s) + 1)]
    for v in range(1, len(step)):
        buckets[length[v]].append(v)
    total = 0
    for size in range(len(s), 0, -1):
        for v in buckets[size]:
            up = link[v]
            total += beat[v] * (length[v] - length[up])  # viz: state
            if up:
                if first[up] < 0:
                    first[up], beat[up] = first[v], beat[v]
                else:
                    gaps = [g for g in (beat[up], beat[v], abs(first[up] - first[v])) if g]
                    beat[up] = min(gaps)
    return total


def main():
    print(total_beat(sys.stdin.read().strip()))


main()
