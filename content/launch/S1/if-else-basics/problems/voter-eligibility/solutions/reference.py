import sys


def main():
    data = sys.stdin.read().split()
    age = int(data[0])                    # viz: read
    if age >= 18:                         # viz: check
        msg = "Can vote"
    else:
        msg = "Cannot vote yet"
    print(msg)                            # viz: print


main()
