import sys
from collections import deque

# Simplest correct idea: a breadth-first search over the stones. Every jump of length 1..a[i] is an edge,
# so the first time the search reaches stone n - 1 it has used the fewest jumps. O(n * max a).


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    dist = [-1] * n
    dist[0] = 0
    q = deque([0])
    while q:
        i = q.popleft()
        for j in range(i + 1, min(n - 1, i + a[i]) + 1):
            if dist[j] == -1:
                dist[j] = dist[i] + 1
                q.append(j)
    print(dist[n - 1])


main()
