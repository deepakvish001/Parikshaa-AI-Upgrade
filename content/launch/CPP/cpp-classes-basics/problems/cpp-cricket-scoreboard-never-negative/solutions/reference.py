import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    accepted = {"1": [], "2": []}
    refused = {"1": 0, "2": 0}
    for i in range(q):
        team, delta = data[1 + 2 * i], int(data[2 + 2 * i])
        total = sum(accepted[team])
        if total + delta < 0:
            refused[team] += 1
            print("NO", total)
        else:
            accepted[team].append(delta)
            print("OK", total + delta)
    print(sum(accepted["1"]), sum(accepted["2"]), refused["1"], refused["2"])


main()
