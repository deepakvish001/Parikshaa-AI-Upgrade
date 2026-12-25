import sys

def ring_report(m, moves):
    x = 0
    report = []
    for k in moves:
        x += k
        lap = int(x / m)
        stop = x - lap * m
        report.append((lap, stop, (m - stop) % m))
    return report


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    for lap, stop, ahead in ring_report(m, data[2:2 + q]):
        print(lap, stop, ahead)


main()
