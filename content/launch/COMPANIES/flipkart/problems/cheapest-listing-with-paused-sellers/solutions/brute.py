import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    items = []
    closed = set()
    for i in range(1, q + 1):
        w = data[i].split()
        if w[0] == "ADD":
            items.append([int(w[1]), int(w[2]), True])
        elif w[0] == "PRICE":
            items[int(w[1]) - 1][1] = int(w[2])
        elif w[0] == "PAUSE":
            closed.add(int(w[1]))
        elif w[0] == "RESUME":
            closed.discard(int(w[1]))
        else:
            best = None
            for n, (s, p, alive) in enumerate(items):
                if alive and s not in closed and (best is None or p < items[best][1]):
                    best = n
            if best is None:
                print(-1)
            else:
                items[best][2] = False
                print(best + 1, items[best][1])


main()
