import sys


def copied_essays(essays, num, den, common):
    sets = [set(e) for e in essays]
    seen = {}
    for s in sets:
        for w in s:
            seen[w] = seen.get(w, 0) + 1
    sets = [{w for w in s if seen[w] <= common} for s in sets]
    n = len(sets)
    friends = [[] for _ in range(n)]
    pairs = 0
    for i in range(n):
        for j in range(i):
            either = len(sets[i] | sets[j])
            if sets[i] and sets[j] and len(sets[i] & sets[j]) * den >= num * either:
                pairs += 1
                friends[i].append(j)
                friends[j].append(i)
    done = [False] * n
    groups = largest = 0
    for i in range(n):
        if done[i] or not friends[i]:
            continue
        done[i] = True
        stack, size = [i], 0
        while stack:
            at = stack.pop()
            size += 1
            for j in friends[at]:
                if not done[j]:
                    done[j] = True
                    stack.append(j)
        groups += 1
        largest = max(largest, size)
    return pairs, groups, largest


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, num, den, common = data[at:at + 4]
        at += 4
        essays = []
        for _ in range(n):
            size = data[at]
            essays.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print(*copied_essays(essays, num, den, common))


main()
