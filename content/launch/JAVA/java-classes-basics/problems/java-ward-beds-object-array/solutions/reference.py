import sys


def main():
    lines = sys.stdin.read().split("\n")
    a, b, q = map(int, lines[0].split())
    wards = [[""] * a, [""] * b]
    for i in range(1, q + 1):
        p = lines[i].split()
        beds = wards[int(p[1]) - 1]
        if p[0] == "3":
            print(" ".join(f"{j}:{x or '-'}" for j, x in enumerate(beds, 1)))
        elif p[0] == "1":
            if p[2] in beds or "" not in beds:
                print(-1)
            else:
                j = beds.index("")
                beds[j] = p[2]
                print(j + 1)
        elif p[2] in beds:
            j = beds.index(p[2])
            beds[j] = ""
            print(j + 1)
        else:
            print(-1)


main()
