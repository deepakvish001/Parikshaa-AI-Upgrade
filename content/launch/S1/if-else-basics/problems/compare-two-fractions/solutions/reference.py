import sys


def main():
    data = sys.stdin.read().split()
    a, b, c, d = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # viz: read
    left = a * d                          # viz: left
    right = c * b                         # viz: right
    if left > right:
        print("FIRST")                    # viz: print
    else:
        if right > left:
            print("SECOND")
        else:
            print("EQUAL")


main()
