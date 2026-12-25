import sys


def main():
    v = [int(w) for w in sys.stdin.read().split()]
    cap, rounds, m, n = v[0], v[1], v[2], v[3]
    register = v[4:4 + n]
    total = n * rounds if rounds else n * (cap + 1) * (m + 2)
    tray = []
    out = []
    for i in range(total):
        x = register[i % n]
        if x == 0 or sum(tray) + x > cap:
            if tray:
                out.append((len(tray), sum(tray), i + 1))
            tray = []
        if x:
            tray.append(x)
            if sum(tray) == cap:
                out.append((len(tray), sum(tray), i + 1))
                tray = []
        if len(out) >= m:
            break
    if rounds and tray and len(out) < m:
        out.append((len(tray), sum(tray), total))
    out = out[:m]
    for row in out:
        print(*row)
    print("trays", len(out))


main()
