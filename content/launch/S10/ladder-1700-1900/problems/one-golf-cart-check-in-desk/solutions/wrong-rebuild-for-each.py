import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    people = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    people.sort(key=lambda p: -p[1])
    total = sum(p[0] for p in people)
    best = None
    for cart in range(n):
        clock, last = 0, total
        for j in range(n):
            if j != cart:
                clock += people[j][0]
                if clock + people[j][1] > last:
                    last = clock + people[j][1]
        if best is None or last < best:
            best = last
    print(best)


main()
