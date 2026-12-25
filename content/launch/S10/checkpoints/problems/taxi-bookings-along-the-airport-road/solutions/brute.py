import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rides = sorted(data[1 + 5 * i:6 + 5 * i] for i in range(data[0]))
    total = []
    for j, (s, p, e, q, f) in enumerate(rides):
        best = 0
        for i in range(j):
            if s - rides[i][2] >= abs(p - rides[i][3]):
                best = max(best, total[i])
        total.append(best + f)
    print(max(total))


main()
