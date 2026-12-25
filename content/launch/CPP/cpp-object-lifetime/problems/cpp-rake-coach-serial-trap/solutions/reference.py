import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    q = next(data)
    out = []
    yard = []
    made = 0

    def born(seats):
        nonlocal made
        made += 1
        out.append(f"+#{made} {seats}")
        return [made, seats]

    def copy(c):
        nonlocal made
        made += 1
        out.append(f"*#{made}<#{c[0]}")
        return [made, c[1]]

    def show(c):
        out.append(f"#{c[0]}={c[1]}")

    def die(c):
        out.append(f"-#{c[0]}")

    for _ in range(q):
        t = next(data)
        if t == 1:
            yard.append(born(next(data)))
        elif t == 2:
            c = born(next(data))
            c[1] += next(data)
            c[1] += next(data)
            show(c)
            die(c)
            out.append("gone")
        elif t in (3, 5):
            a = next(data)
            if not yard:
                out.append("none")
                continue
            c = copy(yard[-1])
            c[1] += a
            show(c)
            if t == 3:
                show(yard[-1])
                die(c)
            else:
                die(c)
                show(yard[-1])
        elif t == 4:
            if yard:
                die(yard.pop())
            else:
                out.append("none")
        elif t == 6:
            out.append(f"{made} {len(yard)}")
        else:
            i = next(data)
            if i <= len(yard):
                yard.append(copy(yard[i - 1]))
            else:
                out.append("none")
    while yard:
        die(yard.pop())
    out.append(f"{made} 0")
    print("\n".join(out))


main()
