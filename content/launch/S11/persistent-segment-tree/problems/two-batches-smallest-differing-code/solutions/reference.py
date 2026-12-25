import sys


def first_difference(n, a, q, l1, r1, l2, r2):
    # a[0..n-1] are the codes; comparison i is l1[i], r1[i], l2[i], r2[i]. Return the triples.
    codes = sorted(set(a))
    rank = {code: i for i, code in enumerate(codes)}
    rng = random.Random()
    weight = [rng.randrange(1, 1 << 31) for _ in codes]
    top = len(codes) - 1
    left, right, num, mark = [0], [0], [0], [0]
    root = [0]
    for value in a:
        pos = rank[value]
        w = weight[pos]
        old = root[-1]
        root.append(len(num))
        lo, hi = 0, top
        while True:
            node = len(num)
            num.append(num[old] + 1)
            mark.append(mark[old] + w)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1
    answers = []
    for i in range(q):
        p, o, s, t = root[r1[i]], root[l1[i] - 1], root[r2[i]], root[l2[i] - 1]
        if num[p] - num[o] == num[s] - num[t] and mark[p] - mark[o] == mark[s] - mark[t]:
            answers.append((-1, 0, 0))  # viz: alike
            continue
        lo, hi = 0, top
        while lo < hi:
            mid = (lo + hi) // 2
            x, y, z, w = left[p], left[o], left[s], left[t]
            if num[x] - num[y] != num[z] - num[w] or mark[x] - mark[y] != mark[z] - mark[w]:
                p, o, s, t, hi = x, y, z, w, mid
            else:
                p, o, s, t, lo = right[p], right[o], right[s], right[t], mid + 1
        answers.append((codes[lo], num[p] - num[o], num[s] - num[t]))  # viz: verdict
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for code, first, second in first_difference(n, data[2:2 + n], q, rest[0::4], rest[1::4], rest[2::4], rest[3::4]):
        print(code if code < 0 else f"{code} {first} {second}")


import random

main()
