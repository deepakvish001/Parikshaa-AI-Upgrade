import sys


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    real, plan = [], []
    for _ in range(q):
        t = next(data)
        if t == "1":
            kind = next(data)
            real.append([kind, int(next(data)), 0])
        elif t in ("2", "6"):
            train = real if t == "2" else plan
            i = int(next(data))
            k = int(next(data))
            if i > len(train):
                print("none")
            elif train[i - 1][2] + k <= train[i - 1][1]:
                train[i - 1][2] += k
                print("yes")
            else:
                print("no")
        elif t == "3":
            plan = [list(c) for c in real]
        else:
            train = real if t == "4" else plan
            booked = sum(c[2] for c in train)
            money = 0
            for kind, cap, got in train:
                if kind == "S":
                    money += 500 * got
                else:
                    money += 300 * got + (1000 if got == cap else 0)
            print(len(train), booked, money)


main()
