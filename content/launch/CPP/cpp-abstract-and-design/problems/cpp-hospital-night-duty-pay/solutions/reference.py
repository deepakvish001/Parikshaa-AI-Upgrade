import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    total = 0
    for row in lines[1:n + 1]:
        kind, *rest = row.split()
        v = [int(x) for x in rest]
        pay = 0
        if kind != "V":
            if kind == "N":
                pay = v[0] * 700
            else:
                pay = v[0] * 300
            if kind == "S":
                pay += v[1] * 9000
            pay += max(v[-1], 0) * 400
        total += pay
        print(pay)
    print(total)


main()
