import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    name = data[1]                                 # viz: read
    line = "Call " + name + " at " + str(m)        # viz: line
    print(line)                                    # viz: print


main()
