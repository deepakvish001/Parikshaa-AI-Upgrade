import sys


def main():
    data = sys.stdin.read().split()
    M, s, t, a, b, c = [int(x) for x in data[:6]]
    broken = set(int(x) for x in data[6:])
    now = {s}
    for presses in range(M + 1):
        if t in now:
            print(presses)
            return
        after = set(now)
        for v in now:
            for w in (min(M, v + a), max(0, v - b), v // 2):
                if w not in broken:
                    after.add(w)
        if after == now:
            break
        now = after
    print(-1)


main()
