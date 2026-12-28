import math
import sys


def no(reason):
    print(reason)
    sys.exit(1)


def main():
    key = open(sys.argv[2], encoding="utf-8").read().split()
    try:
        said = open(sys.argv[3], encoding="utf-8").read().split()
    except UnicodeDecodeError:
        no("the output is not plain text")
    if len(said) != len(key):
        no("%d values expected, %d found" % (len(key), len(said)))
    for i in range(0, len(key), 3):
        case = i // 3 + 1
        if said[i] != key[i]:
            no("case %d: the number of tosses is wrong" % case)
        if said[i + 1] != key[i + 1]:
            no("case %d: the number of heads is wrong" % case)
        try:
            value = float(said[i + 2])
        except ValueError:
            no("case %d: the error is not a number" % case)
        if not math.isfinite(value) or abs(value - float(key[i + 2])) > 1.0001e-5 * float(key[i + 2]):
            no("case %d: the error is wrong" % case)
    sys.exit(0)


main()
