import sys


def main():
    data = sys.stdin.read().split()
    total = int(data[0])            # viz: read
    people = int(data[1])
    absent = int(data[2])
    share = total // people         # viz: divide
    print(share)                    # viz: print


main()
