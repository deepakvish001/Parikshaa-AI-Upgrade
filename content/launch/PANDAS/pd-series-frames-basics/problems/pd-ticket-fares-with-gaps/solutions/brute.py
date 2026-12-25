import sys


def main():
    data = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 2
        total = 0.0
        for i in range(n):
            route, tickets, fare = data[pos + i].split(",")
            if fare in ("", "-", "?", "NA"):
                print(route, "NaN", "NaN")
            else:
                amount = int(tickets) * float(fare)
                total += amount
                print(route, "%.2f" % float(fare), "%.2f" % amount)
        pos += n
        print("TOTAL %.2f" % total)


main()
