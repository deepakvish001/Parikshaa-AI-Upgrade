import sys


def show(table):
    for row in table:
        print(" ".join(str(x) if x != "" else "-" for x in row))


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    need = [[0] * 4 for _ in range(3)]
    price = [[0] * 2 for _ in range(4)]
    sheet = [[""] * 3 for _ in range(2)]
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "Q":
            need[int(p[1])][int(p[2])] = int(p[3])
        elif p[0] == "P":
            price[int(p[1])][int(p[2])] = int(p[3])
        elif p[0] == "S":
            sheet[int(p[1])][int(p[2])] = p[3]
        elif p[0] == "NEED":
            show(zip(*need))
        elif p[0] == "CALL":
            show(zip(*sheet))
        else:
            cost = [[sum(row[j] * price[j][k] for j in range(4)) for k in range(2)] for row in need]
            show(cost if p[0] == "COST" else zip(*cost))
    print("done")


main()
