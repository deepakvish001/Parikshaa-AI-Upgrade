import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, b = data[0], data[1]
    p = 2
    done = total = torn = puts = busiest = 0
    for _ in range(b):
        m = data[p]
        for x in data[p + 1: p + 1 + m]:
            if x > 0:
                done += 1
                total += x
            else:
                torn += 1
        p += m + 1
        puts += m
        busiest = max(busiest, min(w, m))
        print("shelved", done, "shelves", total, "torn", torn)
    puts += w
    print("puts", puts, "marks", puts, "stops", w)
    print("busy", busiest, "left", 0)


main()
