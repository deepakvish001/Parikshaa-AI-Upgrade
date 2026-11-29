import sys


def main():
    data = sys.stdin.read().split()
    salem, hosur, trichy = int(data[0]), int(data[1]), int(data[2])   # viz: read
    total = salem + hosur + trichy                                    # viz: add
    print(total)                                                      # viz: print


main()
