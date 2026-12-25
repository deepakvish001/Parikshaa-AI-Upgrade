import sys
import re


def main():
    s = sys.stdin.read().split()[0]
    print(re.sub(r"(.)\1{2,}", lambda hit: hit.group(1) + str(len(hit.group(0))), s))


main()
