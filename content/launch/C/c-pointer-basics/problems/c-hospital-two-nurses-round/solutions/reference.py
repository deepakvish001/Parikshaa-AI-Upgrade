import sys


def main():
    import sys
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    doses = [int(x) for x in d[2:2 + n]]
    where = {"A": 0, "B": n - 1}
    for i in range(q):
        op, who = d[2 + n + 2 * i], d[3 + n + 2 * i]
        if op == "N":
            where[who] = (where[who] + 1) % n
        elif op == "G":
            doses[where[who]] += 1
        else:
            where["A"], where["B"] = where["B"], where["A"]
        print(where["A"] + 1, where["B"] + 1)
    print(*doses)


main()
