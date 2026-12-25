import sys


def duty_chain(line):
    return " > ".join(line.strip().split(" "))


def main():
    print(duty_chain(sys.stdin.readline().rstrip("\n")))


main()
