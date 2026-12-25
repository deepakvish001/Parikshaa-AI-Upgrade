# Write the class Shelf here.
class Shelf:
    def __init__(self, price, stock):
        pass


def main():
    k, q = map(int, input().split())
    shelves = {}
    for _ in range(q):
        parts = input().split()
        op, i = parts[0], int(parts[1])
        if op == "new":
            try:
                shelves[i] = Shelf(int(parts[2]), int(parts[3]))
                print("ok")
            except ValueError:
                print("bad")
            continue
        if i not in shelves:
            print("none")
            continue
        shelf = shelves[i]
        if op == "show":
            print(shelf.price, shelf.stock, shelf.value)
        elif op == "value":
            try:
                shelf.value = int(parts[2])
                print("changed")
            except AttributeError:
                print("read only")
        else:
            x = int(parts[2])
            try:
                if op == "price":
                    shelf.price = x
                elif op == "stock":
                    shelf.stock = x
                else:
                    shelf.stock -= x
                print("ok")
            except ValueError:
                print("bad")


main()
