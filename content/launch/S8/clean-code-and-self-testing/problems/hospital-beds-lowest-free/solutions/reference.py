import sys


def assign_beds(k, kinds, ids):
    # kinds[i] is "A" or "L". Return the bed of every arrival, 0 if none.
    freed, unused = [], 1
    line, head = [], 0
    bed, gone, order = {}, set(), []
    for kind, p in zip(kinds, ids):
        if kind == "A":
            order.append(p)
            if freed:
                bed[p] = heapq.heappop(freed)  # viz: reuse
            elif unused <= k:
                bed[p] = unused  # viz: fresh
                unused += 1
            else:
                line.append(p)  # viz: wait
            continue
        if p not in bed:
            gone.add(p)  # viz: quit
            continue
        while head < len(line) and line[head] in gone:
            head += 1
        if head < len(line):
            bed[line[head]] = bed[p]  # viz: hand
            head += 1
        else:
            heapq.heappush(freed, bed[p])  # viz: free
    return [bed.get(p, 0) for p in order]


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    kinds = data[2::2]
    ids = [int(x) for x in data[3::2]]
    print(*assign_beds(k, kinds, ids))


import heapq
main()
