import sys


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    money = {"D": 0, "N": 0}
    out = []
    for line in data[1:q + 1]:
        part = line.split()
        if part[0] == "t":
            out.append(f"{money['D']} {money['N']}")
            continue
        desk, slip, age = part[1], part[2], int(part[3])
        child_slip = slip == "C"
        cost = (40 if child_slip else 100) + age
        if desk == "N":
            cost += 20 if child_slip else 50
        money[desk] += cost
        out.append(str(cost))
    print("\n".join(out))


main()
