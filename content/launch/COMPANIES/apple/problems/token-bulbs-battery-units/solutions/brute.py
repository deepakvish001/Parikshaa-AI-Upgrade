import sys


def main():
    data = sys.stdin.read().split()
    bulbs, q = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + bulbs]]
    at = 2 + bulbs
    for _ in range(q):
        now, t = int(data[at]), int(data[at + 1])
        at += 2
        total = 0
        for _step in range(t):
            after = (now + 1) % (2 ** bulbs)
            changed = now ^ after
            for i in range(bulbs):
                if changed >> i & 1:
                    total += cost[i]
            now = after
        print(total)


main()
