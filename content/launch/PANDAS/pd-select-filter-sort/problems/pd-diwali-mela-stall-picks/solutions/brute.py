import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, budget, limit = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        chosen = []
        for _ in range(n):
            code, price, wait, coupon = data[pos], int(data[pos + 1]), int(data[pos + 2]), data[pos + 3]
            pos += 4
            if coupon == "1":
                chosen.append(code)
            elif price <= budget and wait <= limit:
                chosen.append(code)
        print(" ".join(chosen) if chosen else "NONE")


main()
