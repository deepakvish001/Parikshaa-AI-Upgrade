import sys


def main():
    data = sys.stdin.read().split()
    d, c, q = int(data[0]), int(data[1]), int(data[2])
    desk, cupboard = [], []
    out = []
    for patient in data[3:3 + q]:
        where = 0
        for i in range(len(desk)):
            if desk[i] == patient:
                desk.pop(i)
                where = 1
                break
        if where == 0:
            for i in range(len(cupboard)):
                if cupboard[i] == patient:
                    cupboard.pop(i)
                    where = 2
                    break
        desk.append(patient)
        if len(desk) > d:
            cupboard.append(desk.pop(0))
            if len(cupboard) > c:
                cupboard.pop(0)
        out.append(where)
    print(*out)


main()
