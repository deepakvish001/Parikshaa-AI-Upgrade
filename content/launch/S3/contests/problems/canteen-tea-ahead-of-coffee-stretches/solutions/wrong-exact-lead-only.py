import sys


def main():
    data = sys.stdin.read().split()
    n, k, sales = int(data[0]), int(data[1]), data[2]
    value = {"T": 1, "C": -1, "S": 0}
    seen = {0: 1}
    lead = total = 0
    for order in sales:
        lead += value[order]
        total += seen.get(lead - k, 0)
        seen[lead] = seen.get(lead, 0) + 1
    print(total)


main()
