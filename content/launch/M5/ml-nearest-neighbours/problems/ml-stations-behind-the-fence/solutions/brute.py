import sys


def build(ids, S, depth, d):
    if not ids:
        return None
    axis = depth % d
    ids = sorted(ids)
    ids.sort(key=lambda i: S[i][axis])
    half = len(ids) // 2
    return (ids[half], axis, build(ids[:half], S, depth + 1, d), build(ids[half + 1:], S, depth + 1, d))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d, k = data[at:at + 4]
        at += 4
        rows = []
        for _ in range(n + m):
            rows.append(data[at:at + d])
            at += d
        S = rows[:n]
        tree = build(list(range(n)), S, 0, d)
        for q in rows[n:]:
            rank = sorted((sum((a - b) ** 2 for a, b in zip(S[i], q)), i) for i in range(n))
            met, waiting = [], [(tree, -1)]
            while waiting:
                node, fence = waiting.pop()
                if node is None:
                    continue
                if len(met) >= k and fence > sorted(met)[k - 1]:
                    continue
                i, axis, left, right = node
                met.append(sum((a - b) ** 2 for a, b in zip(S[i], q)))
                gap = (q[axis] - S[i][axis]) ** 2
                if q[axis] < S[i][axis]:
                    waiting += [(right, gap), (left, -1)]
                else:
                    waiting += [(left, gap), (right, -1)]
            print(*[i for _, i in rank[:k]], len(met))


main()
