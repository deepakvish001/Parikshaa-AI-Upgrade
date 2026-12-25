import sys


def sort_stones(n, a):
    # a[1..n] is the row (a[0] is not used). Return a list of (slot, slot) swaps.
    after = list(a)
    before = [0] * (n + 1)
    for slot in range(1, n + 1):
        before[after[slot]] = slot
    swaps = []
    seen = [False] * (n + 1)
    odd_only = []
    even_only = []
    for start in range(1, n + 1):
        if seen[start]:
            continue
        odds = 0
        size = 0
        x = start
        while not seen[x]:
            seen[x] = True
            odds += x % 2
            size += 1
            x = after[x]
        if size > 1 and odds == size:
            odd_only.append(start)
        if size > 1 and odds == 0:
            even_only.append(start)

    joins = []
    both = min(len(odd_only), len(even_only))
    for i in range(max(len(odd_only), len(even_only))):
        if i < both:
            joins.append((odd_only[i], even_only[i]))
        elif i < len(odd_only):
            joins.append((odd_only[i], 2))
        else:
            joins.append((even_only[i], 1))
    for u, v in joins:
        p = before[u]
        r = before[v]
        swaps.append((p, r))  # viz: join
        after[p] = v
        after[r] = u
        before[v] = p
        before[u] = r

    done = [False] * (n + 1)
    for start in range(1, n + 1):
        if done[start]:
            continue
        count = [0, 0]
        x = start
        while not done[x]:
            done[x] = True
            count[x % 2] += 1
            x = after[x]
        y = start
        size = count[0] + count[1]
        while size > 1:
            x = before[y]
            if size == 2 or (x % 2 != y % 2 and count[x % 2] >= 2):
                w = before[x]
                swaps.append((w, x))  # viz: home
                after[w] = y
                before[y] = w
                count[x % 2] -= 1
                size -= 1
                z = y
                for _ in range(size):
                    z = after[z]
            else:
                y = x
    return swaps


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [0]
    for word in data[1:]:
        a.append(int(word))
    swaps = sort_stones(n, a)
    print(len(swaps))
    for i, j in swaps:
        print(i, j)


main()
