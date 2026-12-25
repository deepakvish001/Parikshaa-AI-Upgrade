import sys


def main():
    data = iter(sys.stdin.read().split())
    log = []
    gone = {}
    serial = 0

    def last(position, value):
        for k in range(len(log) - 1, -1, -1):
            if log[k][position] == value:
                return k
        return -1

    def top(item):
        k = last(1, item)
        return 0 if k < 0 else log[k][3]

    for _ in range(int(next(data))):
        word = next(data)
        if word == "SET" or word == "REMOVE":
            clerk, item = int(next(data)), int(next(data))
            price = int(next(data)) if word == "SET" else None
            if word == "REMOVE":
                k = last(1, item)
                if k < 0 or log[k][2] is None:
                    print("NO_ITEM")
                    continue
            serial += 1
            log.append((clerk, item, price, serial, top(item)))
            gone[clerk] = []
            print("OK")
        elif word == "UNDO":
            clerk = int(next(data))
            k = last(0, clerk)
            if k < 0:
                print("NOTHING_TO_UNDO")
            elif top(log[k][1]) != log[k][3]:
                print("BLOCKED")
            else:
                gone.setdefault(clerk, []).append(log.pop(k))
                print("OK")
        elif word == "REDO":
            clerk = int(next(data))
            if not gone.get(clerk):
                print("NOTHING_TO_REDO")
            elif top(gone[clerk][-1][1]) != gone[clerk][-1][4]:
                print("BLOCKED")
            else:
                log.append(gone[clerk].pop())
                print("OK")
        else:
            k = last(1, int(next(data)))
            if word == "PRICE":
                print("NONE" if k < 0 or log[k][2] is None else log[k][2])
            else:
                print("NONE" if k < 0 else log[k][0])


main()
