import sys
from bisect import bisect_left, bisect_right
def easy_rides(crowd, questions):
    # crowd: the n numbers (crowd[0] is station 1). questions: pairs (l, r). Return the answers in their order.
    n = len(crowd)
    ending = [[] for _ in range(n)]
    for j, (l, r) in enumerate(questions):
        ending[r - 1].append((l - 1, j))
    # boards: stations that are still at least as crowded as everything after them.
    # The rides of the station at depth d = add[0] + ... + add[d]; total = the sum of all of add.
    boards = []
    add = [0] * (n + 1)
    total = weighted = 0
    B = 512
    plain = [0] * (n // B + 1)      # sums of add over blocks, and of add[d] * d
    heavy = [0] * (n // B + 1)
    closed = [0] * n                # the final rides of a station that left the stack
    closed_block = [0] * (n // B + 1)
    closed_total = 0
    calm = []                       # stations with growing crowds: finds the last smaller one
    out = [0] * len(questions)
    for r in range(n):
        x = crowd[r]
        while calm and crowd[calm[-1]] >= x:
            calm.pop()
        before = calm[-1] if calm else -1
        calm.append(r)
        while boards and crowd[boards[-1]] < x:
            i = boards.pop()
            d = len(boards)
            closed[i] = total
            closed_block[i // B] += total
            closed_total += total
            v = add[d]
            if v:
                add[d] = 0
                total -= v
                weighted -= v * d
                plain[d // B] -= v
                heavy[d // B] -= v * d
        d = bisect_right(boards, before)
        if d < len(boards):
            add[d] += 1
            total += 1
            weighted += d
            plain[d // B] += 1
            heavy[d // B] += d
        d = len(boards)             # station r starts with 0 rides
        boards.append(r)  # viz: ride
        if total:
            add[d] = -total
            plain[d // B] -= total
            heavy[d // B] -= total * d
            weighted -= total * d
            total = 0
        for l, j in ending[r]:
            k = l // B
            answer = closed_total - sum(closed_block[:k]) - sum(closed[k * B:l])
            d = bisect_left(boards, l)
            k = d // B
            left = sum(plain[:k]) + sum(add[k * B:d])
            left_heavy = sum(heavy[:k]) + sum(i * add[i] for i in range(k * B, d))
            m = len(boards)
            answer += left * (m - d) + (total - left) * m - (weighted - left_heavy)
            out[j] = answer
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    ends = data[2 + n:]
    questions = [(ends[2 * j], ends[2 * j + 1]) for j in range(q)]
    print("\n".join(map(str, easy_rides(data[2:2 + n], questions))))


main()
