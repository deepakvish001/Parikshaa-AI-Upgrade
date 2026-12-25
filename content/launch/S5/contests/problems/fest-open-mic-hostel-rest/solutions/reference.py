import sys


def stage_times(n, k, t, h):
    # t and h have n entries, in sheet order. Return the starting minute of each act.
    start = [0] * n
    line = {}
    resting = set()
    cooling = deque()
    ready = []
    minute = 0
    signed = 0
    done = 0
    while done < n:
        while signed < n and t[signed] <= minute:
            hostel = h[signed]
            if hostel not in line:
                line[hostel] = deque()
            line[hostel].append(signed)
            if len(line[hostel]) == 1 and hostel not in resting:
                heappush(ready, (signed, hostel))
            signed += 1
        while cooling and cooling[0][0] <= minute:
            hostel = cooling.popleft()[1]
            resting.discard(hostel)
            if line[hostel]:
                heappush(ready, (line[hostel][0], hostel))
        if not ready:
            jump = []
            if signed < n:
                jump.append(t[signed])
            if cooling:
                jump.append(cooling[0][0])
            minute = min(jump)  # viz: jump
            continue
        act, hostel = heappop(ready)
        line[hostel].popleft()
        start[act] = minute  # viz: play
        resting.add(hostel)
        cooling.append((minute + k + 1, hostel))
        minute += 1
        done += 1
    return start


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(x) for x in data[2::2]]
    h = [int(x) for x in data[3::2]]
    print(*stage_times(n, k, t, h))


from collections import deque
from heapq import heappush, heappop

main()
