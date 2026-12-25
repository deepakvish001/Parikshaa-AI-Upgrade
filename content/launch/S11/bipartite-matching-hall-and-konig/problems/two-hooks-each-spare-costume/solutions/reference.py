import sys


def dress_actors(n, a, b):
    # a[i], b[i] are the costumes of actor i. Return a list of (taken, spare).
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    full = [False] * (n + 1)
    spare = n
    out = []

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x, y in zip(a, b):
        p, q = root(x), root(y)
        taken = 1
        if p == q:
            if full[p]:
                taken = 0
            else:
                full[p] = True
                spare -= size[p]
        elif full[p] and full[q]:
            taken = 0
        else:
            if size[p] < size[q]:
                p, q = q, p
            if full[p]:
                spare -= size[q]
            elif full[q]:
                spare -= size[p]
            parent[q] = p
            size[p] += size[q]
            full[p] = full[p] or full[q]
        out.append((taken, spare))  # viz: actor
    return out


def main():
    d = list(map(int, sys.stdin.read().split()))
    for taken, spare in dress_actors(d[0], d[2::2], d[3::2]):
        print(taken, spare)


main()
