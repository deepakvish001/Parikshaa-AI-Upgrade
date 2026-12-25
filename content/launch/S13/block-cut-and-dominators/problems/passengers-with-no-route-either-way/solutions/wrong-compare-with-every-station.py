import sys


def unrelated_passengers(n, steps):
    # steps is a list of triples (a, b, w). Return the totals for the stations 3..n+2.
    after, before = [0] * (n + 3), [0] * (n + 3)  # first list forwards, second list backwards
    people = [0] * (n + 3)
    after[1], before[2] = 2, 1
    for new, (a, b, w) in enumerate(steps, 3):
        people[new] = w
        after[new], after[a] = after[a], new
        before[new], before[b] = before[b], new  # viz: put
    second = []
    v = 2
    while v:
        second.append(v)
        v = before[v]
    second.reverse()
    place, earlier, run = [0] * (n + 3), [0] * (n + 3), 0
    for i, v in enumerate(second, 1):
        place[v] = i
        earlier[v] = run  # passengers before v in the second list
        run += people[v]
    size = n + 2
    tree = [0] * (size + 1)
    total, seen = [0] * (n + 3), 0
    v = 1
    while v:
        both, x = 0, 1
        while x != v:
            if place[x] < place[v]:
                both += people[x]
            x = after[x]
        total[v] = seen + earlier[v] - 2 * both
        w, i = people[v], place[v]
        while i <= size:
            tree[i] += w
            i += i & -i
        seen += w
        v = after[v]
    return total[3:]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(*unrelated_passengers(data[0], list(zip(data[1::3], data[2::3], data[3::3]))), sep="\n")


main()
