import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    table = {("FREE", "b"): "BOOKED", ("FREE", "a"): "OCCUPIED", ("BOOKED", "a"): "OCCUPIED",
             ("BOOKED", "x"): "FREE", ("OCCUPIED", "d"): "CLEANING", ("CLEANING", "c"): "FREE"}
    rate = {"FREE": 0, "BOOKED": 30, "OCCUPIED": 120, "CLEANING": 10}
    state = ["FREE"] * (n + 1)
    bill = [0] * (n + 1)
    total = occupied = 0
    out = []
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "t":
            out.append(f"{total} {occupied}")
            continue
        b = int(p[1])
        if p[0] == "e":
            new = table.get((state[b], p[2]), state[b])
            occupied += (new == "OCCUPIED") - (state[b] == "OCCUPIED")
            state[b] = new
        elif p[0] == "h":
            add = rate[state[b]] * int(p[2])
            bill[b] += add
            total += add
        else:
            out.append(f"{state[b]} {bill[b]}")
    print("\n".join(out))


main()
