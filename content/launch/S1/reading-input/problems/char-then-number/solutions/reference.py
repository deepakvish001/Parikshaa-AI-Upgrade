import sys


def main():
    data = sys.stdin.read().split()
    section = data[0]                                   # viz: read-section
    roll = int(data[1])                                 # viz: read-roll
    print("Section " + section + ", roll " + str(roll))  # viz: print


main()
