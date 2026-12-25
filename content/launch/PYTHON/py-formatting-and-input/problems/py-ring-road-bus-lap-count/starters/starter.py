import sys

def ring_report(m, moves):
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    for lap, stop, ahead in ring_report(m, data[2:2 + q]):
        print(lap, stop, ahead)


main()
