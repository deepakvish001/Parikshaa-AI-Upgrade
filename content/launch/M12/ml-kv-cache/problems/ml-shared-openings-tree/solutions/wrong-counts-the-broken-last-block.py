import sys
import numpy as np


def shared_hits(prompts, B, C):
    import heapq
    child = {}
    place = [None]
    kids = [0]
    last = [0]
    heap = []
    size = 0
    hits = []
    for now, tokens in enumerate(prompts, 1):
        whole = (len(tokens) + B - 1) // B
        parts = [tokens[i * B:(i + 1) * B].tobytes() for i in range(whole)]
        node, i = 0, 0
        while i < whole and (node, parts[i]) in child:
            node = child[(node, parts[i])]
            last[node] = now
            i += 1
        hits.append(i)
        while i < whole:
            if size == C:
                victim = 0
                while heap and not victim:
                    use, a = heapq.heappop(heap)
                    if place[a] is not None and kids[a] == 0 and last[a] == use:
                        victim = a
                if not victim:
                    break
                up = place[victim][0]
                del child[place[victim]]
                place[victim] = None
                kids[up] -= 1
                size -= 1
                if up and kids[up] == 0 and last[up] != now:
                    heapq.heappush(heap, (last[up], up))
            child[(node, parts[i])] = len(place)
            kids[node] += 1
            place.append((node, parts[i]))
            kids.append(0)
            last.append(now)
            node = len(place) - 1
            size += 1
            i += 1
        if node and kids[node] == 0:
            heapq.heappush(heap, (now, node))
    return np.array(hits), size


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, B, C = (int(x) for x in data[at:at + 3])
        at += 3
        prompts = []
        for _ in range(q):
            n = int(data[at])
            prompts.append(data[at + 1:at + 1 + n].copy())
            at += 1 + n
        hits, size = shared_hits(prompts, B, C)
        print(" ".join(str(int(x)) for x in hits))
        print(int(size))


main()
