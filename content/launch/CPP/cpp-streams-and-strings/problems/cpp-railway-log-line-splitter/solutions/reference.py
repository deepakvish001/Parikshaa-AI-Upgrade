import sys


def main():
    lines = sys.stdin.read().split("\n")
    grand = 0
    for row in lines[1:int(lines[0]) + 1]:
        train, station, rest = row.split(",")
        delays = [int(x) for x in rest.split()]
        grand += sum(delays)
        print(f"{train}|{station}|{len(delays)}|{sum(delays)}")
    print(f"all {grand}")


main()
