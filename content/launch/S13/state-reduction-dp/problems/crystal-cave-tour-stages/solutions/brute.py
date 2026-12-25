import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    crystal, sale = data[1:n + 1], data[n + 1:]
    plans = [{0: 0}]
    for end in range(1, n + 1):
        here = {}
        number = 0
        for start in range(end - 1, -1, -1):
            number |= crystal[start]
            for before, money in plans[start].items():
                if before <= number:
                    here[number] = max(here.get(number, 0), money + sale[end - 1])
        plans.append(here)
    print(max(plans[n].values()))


main()
