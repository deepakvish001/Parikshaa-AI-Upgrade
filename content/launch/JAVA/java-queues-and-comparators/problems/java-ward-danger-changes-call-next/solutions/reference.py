import sys
import heapq


def main():
    words = iter(sys.stdin.read().split())
    q = int(next(words))
    live = {}
    heap = []
    out = []
    order = 0
    stamp = 0
    for _ in range(q):
        what = next(words)
        if what == "call":
            answer = -1
            while heap:
                top = heapq.heappop(heap)
                who = top[3]
                if who in live and live[who][2] == top[2]:
                    answer = who
                    del live[who]
                    break
            out.append(answer)
            continue
        who = int(next(words))
        if what == "leave":
            live.pop(who, None)
            continue
        value = int(next(words))
        stamp += 1
        if what == "arrive":
            order += 1
            live[who] = (value, order, stamp)
        elif who in live:
            old = live[who]
            live[who] = (old[0] + value, old[1], stamp)
        else:
            continue
        score, arrived, mark = live[who]
        heapq.heappush(heap, (-score, arrived, mark, who))
    if out:
        print("\n".join(map(str, out)))


main()
