import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    taken = []
    for i in range(n):
        s, e = int(data[2 * i + 1]), int(data[2 * i + 2])
        fine = True
        for x in range(len(taken)):
            for y in range(x + 1, len(taken)):
                low = max(s, taken[x][0], taken[y][0])
                high = min(e, taken[x][1], taken[y][1])
                if low < high:
                    fine = False
                    break
            if not fine:
                break
        if fine:
            taken.append((s, e))
        print("YES" if fine else "NO")


main()
