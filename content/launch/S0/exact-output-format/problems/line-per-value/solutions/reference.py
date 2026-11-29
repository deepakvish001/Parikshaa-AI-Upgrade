import sys


def main():
    data = sys.stdin.read().split()
    f1, f2, f3 = data[0], data[1], data[2]   # viz: read
    print(f1)                                # viz: first
    print(f2)
    print(f3)                                # viz: list-done
    line = f1 + " " + f2 + " " + f3          # viz: build
    print(line)                              # viz: print


main()
