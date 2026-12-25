import re
import sys

def read_tag(label):
    # TODO: return (route, serial, bag) or None
    return None


def main():
    data = sys.stdin.read().split("\n")
    good = 0
    for i in range(int(data[0])):
        t = read_tag(data[1 + i])
        if t is None:
            print("NO")
        else:
            good += 1
            print(t[0], t[1], t[2])
    print(f"good={good}")


main()
