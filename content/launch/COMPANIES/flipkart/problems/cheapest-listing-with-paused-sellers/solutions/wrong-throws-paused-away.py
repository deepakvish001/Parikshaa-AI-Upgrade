import sys
import heapq


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    items = [None]
    paused = set()
    heap = []
    for i in range(1, q + 1):
        w = data[i].split()
        if w[0] == "ADD":
            items.append([int(w[1]), int(w[2]), True])
            heapq.heappush(heap, (int(w[2]), len(items) - 1))
        elif w[0] == "PRICE":
            it = items[int(w[1])]
            if it[2]:
                it[1] = int(w[2])
                heapq.heappush(heap, (it[1], int(w[1])))
        elif w[0] == "PAUSE":
            paused.add(int(w[1]))
        elif w[0] == "RESUME":
            paused.discard(int(w[1]))
        else:
            found = "-1"
            while heap:
                p, x = heapq.heappop(heap)
                s, now, alive = items[x]
                if alive and now == p and s not in paused:
                    items[x][2] = False
                    found = str(x) + " " + str(p)
                    break
            print(found)


main()
