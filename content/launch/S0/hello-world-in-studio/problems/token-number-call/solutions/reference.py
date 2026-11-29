import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                                            # viz: read
    line = "Token " + str(t) + ", please come to counter 1."    # viz: build
    print(line)                                                 # viz: print


main()
