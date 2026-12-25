import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crews = [data[1 + 5 * i:6 + 5 * i] for i in range(n)]
    for mask in range(1 << n):
        chosen = []
        for i, (a, b, c, d, loud) in enumerate(crews):
            chosen.append((c, d, loud) if mask >> i & 1 else (a, b, loud))
        fine = True
        for i in range(n):
            for j in range(i):
                x, y = chosen[i], chosen[j]
                if (x[2] or y[2]) and max(x[0], y[0]) <= min(x[1], y[1]):
                    fine = False
        if fine:
            print("YES")
            print("".join("B" if mask >> i & 1 else "A" for i in range(n)))
            return
    print("NO")


main()
