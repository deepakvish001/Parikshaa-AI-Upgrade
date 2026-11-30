import sys


def main():
    name = sys.stdin.readline().rstrip("\r\n")   # viz: name
    m1 = int(sys.stdin.readline())
    m2 = int(sys.stdin.readline())
    m3 = int(sys.stdin.readline())               # viz: marks
    total = m1 + m2 + m3                         # viz: add
    print(name + ": total " + str(total))        # viz: print


main()
