import sys


def main():
    data = sys.stdin.read().split()
    team, runs, wickets = data[0], int(data[1]), int(data[2])   # viz: read
    line = team + " " + str(runs) + "/" + str(wickets)          # viz: build
    print(line)                                                 # viz: print


main()
