# Wrong (too slow): walks the arrangements in order by backtracking and counts them one by
# one until the k-th.
def walk(pool, cur, left):
    if not pool:
        left[0] -= 1
        return "".join(cur) if left[0] == 0 else None
    for i in range(len(pool)):
        cur.append(pool[i])
        got = walk(pool[:i] + pool[i + 1:], cur, left)
        cur.pop()
        if got is not None:
            return got
    return None


for _ in range(int(input())):
    s, k = input().split()
    print(walk(sorted(s), [], [int(k)]))
