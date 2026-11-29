import sys


def main():
    data = sys.stdin.read().split()
    d, m, y = int(data[0]), int(data[1]), int(data[2])    # viz: read
    print(str(d) + "/" + str(m) + "/" + str(y))           # viz: slash
    print(str(d) + "-" + str(m) + "-" + str(y))           # viz: dash
    print(str(d) + "." + str(m) + "." + str(y))           # viz: dot


main()
