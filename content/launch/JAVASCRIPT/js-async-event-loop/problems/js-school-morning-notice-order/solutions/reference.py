import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    now, soon, later = [], [], []
    boxes = {"now": now, "soon": soon, "later": later}
    for i in range(q):
        kind, word = data[2 + 3 * i], data[3 + 3 * i]
        boxes[kind].append(word)
    print("\n".join(now + ["bell"] + soon + later))


main()
