import sys


def main():
    lines = sys.stdin.read().split("\n")
    city = lines[0].strip()                           # viz: read-city
    pin = int(lines[1])                               # viz: read-pin
    name = lines[2].strip()                           # viz: read-name
    slip = name + ", " + city + " - " + str(pin)      # viz: build
    print(slip)                                       # viz: print


main()
