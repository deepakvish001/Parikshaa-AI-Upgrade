import sys


def main():
    data = sys.stdin.read().split()
    hindi, science, maths = int(data[0]), int(data[1]), int(data[2])   # viz: read
    line = str(hindi) + " " + str(science) + " " + str(maths)          # viz: build
    print(line)                                                        # viz: print


main()
