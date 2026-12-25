import sys


def main():
    tape = sys.stdin.readline().strip()
    n = len(tape)
    out = []
    for p in range(1, n + 1):
        good = True
        for first in range(p):
            start = None
            for step, i in enumerate(range(first, n, p)):
                c = tape[i]
                if c == "?":
                    continue
                need = (c == "-") ^ (step % 2 == 1)
                if start is None:
                    start = need
                elif need != start:
                    good = False
                    break
            if not good:
                break
        if good:
            out.append(p)
    print(len(out))
    print(*out)


main()
