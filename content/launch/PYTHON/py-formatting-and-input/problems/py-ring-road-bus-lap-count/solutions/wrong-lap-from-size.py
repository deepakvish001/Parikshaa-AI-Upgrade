import sys

def ring_report(m, moves):
    x = 0
    report = []
    for k in moves:
        x += k
        lap = abs(x) // m
        report.append((lap if x >= 0 else -lap, x % m, -x % m))
    return report


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    for lap, stop, ahead in ring_report(m, data[2:2 + q]):
        print(lap, stop, ahead)


main()
