import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    label = list(range(n))
    fresh = n
    for _ in range(q):
        t, x = int(next(data)), int(next(data)) - 1
        if t == 1 or t == 2:
            y = int(next(data)) - 1
            a, b = label[x], label[y]
            if a == b:
                continue
            if t == 1:
                label = [a if z == b else z for z in label]
            else:
                label[x] = b
        elif t == 3:
            if label.count(label[x]) > 1:
                label[x] = fresh
                fresh += 1
        else:
            print(label.count(label[x]), len(set(label)))


main()
