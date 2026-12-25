# Write the class Bill here.
class Bill:
    def __init__(self):
        pass
    def put(self, name, qty):
        pass


def main():
    k, q = map(int, input().split())
    bills = [Bill() for _ in range(k + 1)]
    for _ in range(q):
        p = input().split()
        op = p[0]
        if op == "put":
            bills[int(p[1])].put(p[2], int(p[3]))
            print("ok")
        elif op == "add":
            i, j, t = int(p[1]), int(p[2]), int(p[3])
            bills[t] = bills[i] + bills[j]
            print(bills[t])
        elif op == "show":
            print(bills[int(p[1])])
        elif op == "same":
            print("yes" if bills[int(p[1])] == bills[int(p[2])] else "no")
        else:
            try:
                bills[int(p[1])] + int(p[2])
                print("added")
            except TypeError:
                print("cannot")


main()
