import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    label = list(range(n + 1))
    box = [0] * (n + 1)
    for i in range(q):
        t, a, b = (int(z) for z in data[2 + 3 * i:5 + 3 * i])
        if t == 1:
            keep, drop = label[a], label[b]
            if keep != drop:
                for s in range(1, n + 1):
                    if label[s] == drop:
                        label[s] = keep
                box[keep] += box[drop]
        elif t == 2:
            box[label[a]] += b
        elif box[label[a]] >= b:
            box[label[a]] -= b
            print(box[label[a]])
        else:
            print(-1)


main()
