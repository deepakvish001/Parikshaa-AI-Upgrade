def main():
    data = list(map(int, open(0).read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + n]
    used = [False] * n
    found = set()
    cur = []

    def go(left):
        if left == 0:
            found.add(tuple(sorted(cur)))
            return
        for i in range(n):
            if not used[i] and a[i] <= left:
                used[i] = True
                cur.append(a[i])
                go(left - a[i])
                cur.pop()
                used[i] = False

    go(k)
    for b in sorted(found):
        print(*b)
    print(len(found))


main()
