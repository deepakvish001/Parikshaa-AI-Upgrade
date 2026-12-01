import sys


def main():
    data = sys.stdin.read().split()
    age, f = int(data[0]), int(data[1])   # viz: read
    fare = f                              # viz: start
    if age < 12:                          # viz: check
        fare = (f + 1) // 2               # viz: half
    print(fare)                           # viz: print


main()
