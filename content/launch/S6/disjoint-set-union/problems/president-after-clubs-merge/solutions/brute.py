import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    label = list(range(n + 1))
    boss = list(range(n + 1))
    for _ in range(q):
        t, a = int(next(data)), int(next(data))
        if t == 1:
            b = int(next(data))
            p, r = label[a], label[b]
            if p != r:
                cp = label.count(p) - (label[0] == p)
                cr = label.count(r) - (label[0] == r)
                if cr > cp or (cr == cp and boss[r] < boss[p]):
                    boss[p] = boss[r]
                label = [p if z == r else z for z in label]
        elif t == 2:
            print(boss[label[a]])
        else:
            boss[label[a]] = a


main()
