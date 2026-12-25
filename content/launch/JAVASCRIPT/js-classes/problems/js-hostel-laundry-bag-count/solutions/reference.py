import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    names = d[2:2 + n]
    held = [0] * n
    p = 2 + n
    for _ in range(q):
        cmd, i = d[p], int(d[p + 1]) - 1
        p += 2
        if cmd == "show":
            print(names[i], held[i])
            continue
        k = int(d[p])
        p += 1
        if cmd == "add":
            held[i] += k
            print(held[i])
        elif held[i] >= k:
            held[i] -= k
            print("yes", held[i])
        else:
            print("no", held[i])


main()
