import sys


def count_stretches(s, x, y, z):
    # Return the number of stretches whose B, S, R counts are in the ratio x : y : z.
    buys = sells = refunds = 0
    seen = {(0, 0): 1}
    total = 0
    for ch in s:
        if ch == "B":
            buys += 1
        elif ch == "S":
            sells += 1
        else:
            refunds += 1
        key = (y * buys - x * sells, z * sells - y * refunds)
        before = seen.get(key, 0)
        total += 1 if before else 0  # viz: step
        seen[key] = before + 1
    return total


def main():
    data = sys.stdin.read().split()
    print(count_stretches(data[3], int(data[0]), int(data[1]), int(data[2])))


main()
