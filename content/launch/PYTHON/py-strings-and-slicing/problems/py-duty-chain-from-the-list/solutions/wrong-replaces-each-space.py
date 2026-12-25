import sys


def duty_chain(line):
    return line.strip().replace(" ", " > ")


def main():
    print(duty_chain(sys.stdin.readline().rstrip("\n")))


main()
