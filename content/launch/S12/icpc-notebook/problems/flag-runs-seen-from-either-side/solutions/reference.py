import sys


def both_ways(ropes):
    step = [{}]
    link = [-1]
    size = [0]

    def clone_of(p, c, q):
        k = len(step)
        step.append(dict(step[q]))
        link.append(link[q])
        size.append(size[p] + 1)
        while p >= 0 and step[p].get(c) == q:
            step[p][c] = k
            p = link[p]
        link[q] = k
        return k

    for rope in ropes:
        for text in (rope, rope[::-1]):
            last = 0
            for c in text:
                q = step[last].get(c)
                if q is not None:
                    last = q if size[q] == size[last] + 1 else clone_of(last, c, q)
                    continue
                new = len(step)
                step.append({})
                link.append(0)
                size.append(size[last] + 1)
                p = last
                while p >= 0 and c not in step[p]:
                    step[p][c] = new
                    p = link[p]
                if p >= 0:
                    q = step[p][c]
                    link[new] = q if size[q] == size[p] + 1 else clone_of(p, c, q)
                last = new
    return sum(size[v] - size[link[v]] for v in range(1, len(step)))  # viz: all


def palindromes(ropes):
    length = [-1, 0]
    back = [0, 0]
    child = [{}, {}]
    for rope in ropes:
        last = 1
        for i, c in enumerate(rope):
            while i - length[last] - 1 < 0 or rope[i - length[last] - 1] != c:
                last = back[last]
            found = child[last].get(c)
            if found is None:
                found = len(length)
                length.append(length[last] + 2)
                child.append({})
                if length[found] == 1:
                    back.append(1)
                else:
                    p = back[last]
                    while i - length[p] - 1 < 0 or rope[i - length[p] - 1] != c:
                        p = back[p]
                    back.append(child[p][c])
                child[last][c] = found  # viz: pal
            last = found
    return len(length) - 2


def sightings(ropes):
    # ropes is a list of strings. Return the number of different sightings.
    every = both_ways(ropes)
    mirror = palindromes(ropes)
    return (every + mirror) // 2  # viz: half


def main():
    data = sys.stdin.read().split()
    print(sightings(data[1:]))


main()
