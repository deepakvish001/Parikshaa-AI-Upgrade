import sys


def attend(q, t, u, g):
    # line i is t[i], u[i], g[i]; u[i] == 0 is a visit. Return the answers of the visits.
    growing, still = [], []
    total = 0
    out = []
    for i in range(q):
        if u[i]:
            total += 1
            if g[i]:
                heapq.heappush(growing, (-u[i], total, t[i]))  # viz: add
            else:
                heapq.heappush(still, (-u[i], total))  # viz: keep
            continue
        first = None
        if growing:
            first = (growing[0][0] - (t[i] - growing[0][2]), growing[0][1])
        if first is not None and (not still or first < still[0]):
            out.append(heapq.heappop(growing)[1])  # viz: pick
        elif still:
            out.append(heapq.heappop(still)[1])  # viz: take
        else:
            out.append(-1)  # viz: none
    return out


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    t = [int(x) for x in data[1::3]]
    u = [int(x) for x in data[2::3]]
    g = [int(x) for x in data[3::3]]
    print(*attend(q, t, u, g))


import heapq
main()
