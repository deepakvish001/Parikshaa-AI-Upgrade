import sys


def main():
    data = sys.stdin.read().split("\n")
    c, q = map(int, data[0].split())
    stores = [{}, {}]
    for i in range(1, q + 1):
        part = data[i].split()
        word = part[0]
        store = stores[0] if word in ("P", "G") else stores[1]
        key = part[1]
        if word in ("G", "F"):
            if key in store:
                value = store.pop(key)
                store[key] = value
                print(value)
            else:
                print("none")
        else:
            gone = "-"
            if key not in store and len(store) == c:
                gone = next(iter(store))
                del store[gone]
            store[key] = part[2]
            print(gone)
    print(len(stores[0]), len(stores[1]))


main()
