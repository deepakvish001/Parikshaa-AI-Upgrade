import sys
import heapq


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    heap = []
    made = 0
    clock = 0
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "A":
            made += 1
            clock += 1
            heapq.heappush(heap, (int(part[1]), int(part[2]), clock, made))
        elif not heap:
            print(-1)
        else:
            cls, grams, _, ident = heapq.heappop(heap)
            print(ident)
            if part[0] == "R":
                clock += 1
                heapq.heappush(heap, (cls, grams, clock, ident))
    print("left", len(heap))


main()
