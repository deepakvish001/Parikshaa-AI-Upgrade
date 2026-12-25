import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    coaches = []
    total = 0
    for line in data[1:n + 1]:
        part = line.split()
        r = int(part[1])
        ac = int(part[1]) + int(part[2]) if part[0] == "A" else None
        coaches.append([r, ac])
        total += r if ac is None else ac
    out = []
    for line in data[n + 1:n + q + 1]:
        part = line.split()
        if part[0] == "t":
            out.append(str(total))
            continue
        c = coaches[int(part[1]) - 1]
        plain = c[1] is None
        if part[0] == "s":
            own = c[0] if plain else c[1]
            out.append(f"{c[0]} {own} {c[0]} {own}")
        elif part[0] == "r":
            v = int(part[2])
            if plain:
                total += v - c[0]
            c[0] = v
        elif not plain:
            v = int(part[2])
            total += v - c[1]
            c[1] = v
    print("\n".join(out))


main()
