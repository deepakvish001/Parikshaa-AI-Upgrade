import sys


def main():
    data = sys.stdin.read().split()
    for row in data[1:1 + int(data[0])]:
        best = ""
        run = ""
        for c in row:
            if c == "-":
                run = ""
                continue
            run = run + c if run and run[0] == c else c
            if len(run) > len(best):
                best = run
        print(best or "none")


main()
