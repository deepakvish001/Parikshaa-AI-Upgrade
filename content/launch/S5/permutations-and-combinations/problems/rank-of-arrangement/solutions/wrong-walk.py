# Wrong (too slow): walks the arrangements in order by backtracking and counts them until
# the given code appears.
def walk(pool, cur, target, count):
    if not pool:
        count[0] += 1
        return "".join(cur) == target
    for i in range(len(pool)):
        cur.append(pool[i])
        found = walk(pool[:i] + pool[i + 1:], cur, target, count)
        cur.pop()
        if found:
            return True
    return False


for _ in range(int(input())):
    w = input().strip()
    count = [0]
    walk(sorted(w), [], w, count)
    print(count[0])
