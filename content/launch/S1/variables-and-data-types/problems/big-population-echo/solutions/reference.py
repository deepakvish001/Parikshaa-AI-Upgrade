import sys


def main():
    data = sys.stdin.read().split()
    population = int(data[0])                     # viz: read
    line = "Population: " + str(population)       # viz: build
    print(line)                                   # viz: print


main()
