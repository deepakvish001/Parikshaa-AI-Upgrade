import sys


def main():
    data = sys.stdin.read().split()
    n, K, G = int(data[0]), int(data[1]), int(data[2])
    chests = [int(t) for t in data[3 : 3 + K]]
    hands = [int(t) for t in data[3 + K :: 2]]
    reads = data[4 + K :: 2]

    def carried(opened):
        # nodes: explorers 0..n-1, vaults n..n+K-1
        left = list(hands)
        stock = list(chests)
        took = [set() for _ in range(n)]
        total = 0
        while True:
            came = {i: None for i in range(n) if left[i] > 0}
            line = list(came)
            end = None
            for u in line:
                if u >= n:
                    j = u - n
                    if stock[j] > 0:
                        end = u
                        break
                    near = [i for i in range(n) if j in took[i]]
                else:
                    near = [n + j for j in opened if reads[u][j] == "1" and j not in took[u]]
                for v in near:
                    if v not in came:
                        came[v] = u
                        line.append(v)
            if end is None:
                return total
            total += 1
            stock[end - n] -= 1
            v = end
            while came[v] is not None:
                u = came[v]
                if v >= n:
                    took[u].add(v - n)
                else:
                    took[v].remove(u - n)
                v = u
            left[v] -= 1

    ways = [0] * (K + 1)
    for mask in range(1 << K):
        opened = [j for j in range(K) if mask >> j & 1]
        if sum(min(chests[j], n) for j in opened) >= G and carried(opened) >= G:
            ways[len(opened)] += 1
    for size in range(K + 1):
        if ways[size]:
            print(size, ways[size])
            return
    print(-1)


main()
