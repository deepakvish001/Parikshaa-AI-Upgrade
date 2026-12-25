import sys

def charge(weight, rate=7, fee=2):
    return weight * rate + fee


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    i = 1
    for _ in range(q):
        kind = int(data[i])
        w = int(data[i + 1])
        i += 2
        if kind == 1:
            print(charge(w))
        elif kind == 2:
            print(charge(w, int(data[i])))
            i += 1
        elif kind == 3:
            print(charge(w, fee=int(data[i])))
            i += 1
        elif kind == 4:
            print(charge(w, int(data[i]), int(data[i + 1])))
            i += 2
        else:
            print(charge(w, fee=int(data[i + 1]), rate=int(data[i])))
            i += 2


main()
