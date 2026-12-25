import sys


def count_trips(n, K, u, v, w):
    # road i joins u[i] and v[i] with money effect w[i]. Return the number of possible ordered trips.
    road = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w):
        road[a].append((b, c))
        road[b].append((a, c))
    gone = [False] * (n + 1)
    size = [0] * (n + 1)
    up = [0] * (n + 1)

    def centroid(start):
        order = [start]
        up[start] = 0
        for x in order:
            for y, _ in road[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    order.append(y)
        for x in order:
            size[x] = 1
        half = len(order) / 2
        for x in reversed(order):
            if size[x] >= half:
                return x
            size[up[x]] += size[x]

    def pairs(have, need):
        # have: money on arrival at the centroid, need: money wanted there to go on
        have.sort()
        need.sort()
        total = at = 0
        m = len(need)
        for money in have:
            while at < m and need[at] <= money:
                at += 1
            total += at
        return total

    answer = 0
    waiting = [1]
    while waiting:
        c = centroid(waiting.pop())
        gone[c] = True
        all_have, all_need = [K], [0]
        for first, weight in road[c]:
            if gone[first]:
                continue
            waiting.append(first)
            have, need = [], []
            # node, parent, sum to c, start money wanted to reach c, money wanted at c to go on from it
            stack = [(first, c, weight, max(0, -weight), max(0, -weight))]
            while stack:
                x, parent, total, to_c, from_c = stack.pop()
                if to_c <= K:
                    have.append(K + total)
                need.append(from_c)
                for y, step in road[x]:
                    if y != parent and not gone[y]:
                        s = total + step
                        a = to_c - step
                        stack.append((y, x, s, a if a > 0 else 0, -s if -s > from_c else from_c))
            all_have += have
            all_need += need
            answer -= pairs(have, need)
        answer += pairs(all_have, all_need) - 1  # viz: split
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[:2]
    print(count_trips(n, K, data[2::3], data[3::3], data[4::3]))


main()
