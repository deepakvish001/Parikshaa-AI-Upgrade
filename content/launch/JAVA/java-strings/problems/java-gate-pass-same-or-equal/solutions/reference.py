import sys


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        parts = data[1 + i].split()
        way, x = parts[0], parts[1]
        y = parts[2] if len(parts) > 2 else x
        one_object = way == "share" or (way == "pool" and x == y)
        if one_object:
            print("SAME")
        elif x == y:
            print("EQUAL")
        elif x.lower() == y.lower():
            print("CASE")
        else:
            print("DIFF")


main()
