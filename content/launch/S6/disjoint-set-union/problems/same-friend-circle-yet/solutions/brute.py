import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    label = list(range(n + 1))
    for i in range(q):
        t, a, b = (int(x) for x in data[2 + 3 * i:5 + 3 * i])
        if t == 1:
            old, new = label[a], label[b]
            for s in range(1, n + 1):
                if label[s] == old:
                    label[s] = new
        else:
            print("yes" if label[a] == label[b] else "no")


main()
