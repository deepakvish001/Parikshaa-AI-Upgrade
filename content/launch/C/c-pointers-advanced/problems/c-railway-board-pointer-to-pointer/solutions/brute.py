def main():
    n, q = map(int, input().split())
    names = input().split()
    at = {p: p for p in range(1, n + 1)}
    screen = {p: p for p in range(1, n + 1)}
    index = list(range(1, n + 1))

    def key(p):
        return (names[at[p] - 1], p)

    for _ in range(q):
        part = input().split()
        op, rest = part[0], [int(x) for x in part[1:]]
        if op == "A":
            left = index[:]
            index = []
            while left:
                best = left[0]
                for p in left:
                    if key(p) < key(best):
                        best = p
                left.remove(best)
                index.append(best)
        elif op == "B":
            i, j = rest
            x, y = at[i], at[j]
            at[i] = y
            at[j] = x
        elif op == "P":
            screen[rest[0]] = rest[1]
        elif op == "W":
            s, t = rest
            x, y = screen[s], screen[t]
            screen[s] = y
            screen[t] = x
        else:
            p = screen[rest[0]] if op == "S" else index[rest[0] - 1]
            print(p, names[at[p] - 1], at[p])


main()
