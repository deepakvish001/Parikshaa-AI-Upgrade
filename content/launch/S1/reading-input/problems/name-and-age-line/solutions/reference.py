import sys


def main():
    data = sys.stdin.read().split()               # pieces: the name, then the age
    name = data[0]                                # viz: read-name
    age = int(data[1])                            # viz: read-age
    line = name + " is " + str(age) + " years old"   # viz: build
    print(line)                                   # viz: print


main()
