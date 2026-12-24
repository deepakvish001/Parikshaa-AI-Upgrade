import sys
import heapq


def top_books(entries):
    # entries holds (sign, x). Return the screen after each entry.
    held = {}
    heap = []
    screen = []
    for sign, x in entries:
        had = held.get(x, 0)
        held[x] = had + (1 if sign == "+" else -1)
        heapq.heappush(heap, (-held[x], x))  # viz: push
        while heap and (-heap[0][0] != held[heap[0][1]] or heap[0][0] == 0):
            heapq.heappop(heap)  # viz: stale
        screen.append(heap[0][1] if heap else 0)
    return screen


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    entries = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(q)]
    print(*top_books(entries))


main()
