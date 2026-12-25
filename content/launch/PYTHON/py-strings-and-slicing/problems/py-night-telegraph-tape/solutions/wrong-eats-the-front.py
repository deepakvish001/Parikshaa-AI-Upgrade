def read_tape(tape):
    empty = pin = number = station = word = code = junk = total = 0
    rest = tape
    more = True
    while more:
        f, sep, rest = rest.partition(";")
        more = sep == ";"
        if not f:
            empty += 1
        elif len(f) == 6 and f.isdigit() and f[0] != "0":
            pin += 1
        elif f.isdigit() or (f[0] == "-" and f[1:].isdigit()):
            number += 1
            total += int(f)
        elif 2 <= len(f) <= 4 and f.isalpha() and f.isupper():
            station += 1
        elif f.isalpha():
            word += 1
        elif f.isalnum():
            code += 1
        else:
            junk += 1
    return (empty, pin, number, station, word, code, junk, total)


def main():
    tape = input()
    names = ["EMPTY", "PIN", "NUMBER", "STATION", "WORD", "CODE", "JUNK", "SUM"]
    for name, value in zip(names, read_tape(tape)):
        print(name, value)


main()
