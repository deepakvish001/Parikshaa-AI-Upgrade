import sys


def main():
    data = sys.stdin.read().split()
    k, days = int(data[1]), data[2]
    total = 0
    for part in days.split("E"):
        if len(part) >= k:
            total += part.count("S")
    print(total)


main()
