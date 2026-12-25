import sys


def main():
    data = sys.stdin.read().split()
    m, limit, q = int(data[0]), int(data[1]), int(data[2])
    held = [0] * (m + 1)
    total = 0
    change = {"ISSUE": 1, "RETURN": -1, "RENEW": 0, "LOST": -1}
    price = {"ISSUE": 0, "RETURN": 0, "RENEW": 5, "LOST": 200}
    for i in range(q):
        name, who = data[3 + 2 * i], int(data[4 + 2 * i])
        refused = held[who] >= limit if name == "ISSUE" else held[who] == 0
        if refused:
            print("NO")
            continue
        held[who] += change[name]
        total += price[name]
        print(held[who], price[name])
    print(total)


main()
