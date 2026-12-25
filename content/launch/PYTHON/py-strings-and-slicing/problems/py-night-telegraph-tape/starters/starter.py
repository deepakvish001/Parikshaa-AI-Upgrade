def read_tape(tape):
    # TODO: your code here
    return (0, 0, 0, 0, 0, 0, 0, 0)


def main():
    tape = input()
    names = ["EMPTY", "PIN", "NUMBER", "STATION", "WORD", "CODE", "JUNK", "SUM"]
    for name, value in zip(names, read_tape(tape)):
        print(name, value)


main()
