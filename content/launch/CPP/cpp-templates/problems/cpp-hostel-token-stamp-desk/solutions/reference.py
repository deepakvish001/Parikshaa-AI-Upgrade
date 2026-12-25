import sys


def main():
    data = sys.stdin.read().split()
    issued = {k: 0 for k in ("R", "F", "B", "N", "d", "f")}

    def one(k, star=""):
        issued[k] += 1
        return star + ("X" if k in "df" else k) + str(issued[k])

    print(0, 2, 1)
    pos = 1
    for _ in range(int(data[0])):
        op = data[pos]
        pos += 1
        if op == "1":
            print(one("R"))
        elif op == "2":
            print(one("R"), one("N"), one("F"))
        elif op == "3":
            print(one("B"), one("R"))
        elif op == "4":
            print("-")
        elif op == "5":
            a, b = data[pos], data[pos + 1]
            pos += 2
            first = one("R", "*") if a == "1" else "lost"
            second = one("N")
            third = one("N", "*") if b == "1" else "lost"
            print(first, second, third)
        elif op == "6":
            print(one("F"), one("F"), one("d"))
        elif op == "7":
            a = data[pos]
            pos += 1
            first = one("F", "*") if a == "1" else "lost"
            print(first, one("f"))
        elif op == "8":
            issued["R"] += 1
            print(issued["R"])
        else:
            print(*[issued[k] for k in ("R", "F", "B", "N", "d", "f")])


main()
