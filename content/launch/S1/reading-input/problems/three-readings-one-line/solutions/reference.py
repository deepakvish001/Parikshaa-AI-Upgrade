import sys


def main():
    data = sys.stdin.read().split()          # every value, newlines skipped
    morning = int(data[0])                   # viz: read-morning
    noon = int(data[1])                      # viz: read-noon
    evening = int(data[2])                   # viz: read-evening
    line = str(morning) + " " + str(noon) + " " + str(evening)   # viz: build
    print(line)                              # viz: print


main()
