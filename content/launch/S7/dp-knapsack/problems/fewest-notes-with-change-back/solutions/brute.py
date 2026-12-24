import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x = data[0], data[1]
    values = data[2:]
    top = max(values)
    seen = {0}
    now = [0]
    notes = 0
    while now:
        if x in seen:
            print(notes)
            return
        notes += 1
        nxt = []
        for a in now:
            for v in values:
                for b in (a + v, a - v):
                    if -top <= b <= x + top and b not in seen:
                        seen.add(b)
                        nxt.append(b)
        now = nxt
    print(-1)


main()
