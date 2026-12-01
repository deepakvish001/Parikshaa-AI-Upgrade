import sys


def main():
    data = sys.stdin.read().split()
    start = int(data[0])
    end = int(data[1])                  # viz: read
    print("Start: " + str(start))       # viz: show-start
    print("End: " + str(end))           # viz: show-end


main()
