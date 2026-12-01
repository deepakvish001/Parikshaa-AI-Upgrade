import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    # Dish i (i = 0 .. n - 1) is bit i of an order code.
    name = data[1:2 * n + 1:2]
    price = [int(x) for x in data[2:2 * n + 2:2]]
    q = int(data[2 * n + 1])
    out = []
    for j in range(q):
        m = int(data[2 * n + 2 + j])
        picked = []
        total = 0  # viz: order
        for i in range(n):
            if (m >> i) & 1:  # bit i is 1: dish i is in the order
                picked.append(name[i])
                total += price[i]  # viz: pick
        if not picked:
            picked.append("none")  # the code 0 has no dish
        # At most 20 * 10^5 = 2 * 10^6, so a plain int is enough in every language.
        out.append(" ".join(picked) + " " + str(total))
    sys.stdout.write("\n".join(out) + "\n")


main()
