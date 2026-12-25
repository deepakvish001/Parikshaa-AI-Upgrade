import sys
import heapq


def proof_lengths(s, t):
    # Return a list: for every position of s, the length of the shortest proof that covers it, or -1.
    n = len(s)
    link, size, edges, ends = [-1], [0], [{}], [0]
    prefix = []
    last = 0
    for ch in s + "#" + t:
        cur = len(size)
        size.append(size[last] + 1)
        link.append(0)
        edges.append({})
        ends.append(1)
        p = last
        while p >= 0 and ch not in edges[p]:
            edges[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = edges[p][ch]
            if size[p] + 1 == size[q]:
                link[cur] = q
            else:
                clone = len(size)
                size.append(size[p] + 1)
                link.append(link[q])
                edges.append(dict(edges[q]))
                ends.append(0)
                while p >= 0 and edges[p].get(ch) == q:
                    edges[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur
        prefix.append(cur)

    states = len(size)
    order = [[] for _ in range(len(prefix) + 1)]
    for v in range(1, states):
        order[size[v]].append(v)
    for length in range(len(prefix), 0, -1):
        for v in order[length]:
            ends[link[v]] += ends[v]
    starting = [[] for _ in range(n)]
    for end in range(n):
        v = prefix[end]
        if ends[v] == 1:
            need = size[link[v]] + 1
            starting[end - need + 1].append((need, end))
    later = [n * 3] * (n + 1)  # smallest end of a proof that starts here or later
    for i in range(n - 1, -1, -1):
        later[i] = min([later[i + 1]] + [end for _, end in starting[i]])
    answer, heap = [], []
    for p in range(n):
        for item in starting[p]:
            heapq.heappush(heap, item)
        while heap and heap[0][1] < p:
            heapq.heappop(heap)
        best = heap[0][0] if heap else n * 3
        best = min(best, later[p + 1] - p + 1)  # viz: stamp
        answer.append(best if best <= n else -1)
    return answer


def main():
    data = sys.stdin.read().split()
    print(*proof_lengths(data[0], data[1]))


main()
