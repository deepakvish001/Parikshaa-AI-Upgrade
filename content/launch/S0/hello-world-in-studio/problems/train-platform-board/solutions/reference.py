import sys


def main():
    data = sys.stdin.read().split()
    train = data[0]                                                   # viz: train
    p = int(data[1])                                                  # viz: platform
    line = train + " Express arrives on platform " + str(p) + "."    # viz: build
    print(line)                                                       # viz: print


main()
