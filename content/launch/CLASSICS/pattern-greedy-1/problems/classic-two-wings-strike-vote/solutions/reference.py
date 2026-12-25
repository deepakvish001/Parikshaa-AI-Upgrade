import sys
from collections import deque


def last_wing(line):
    # line has only 'N' and 'T'. Return "Neem" or "Teak".
    n = len(line)
    neem = deque(i for i, c in enumerate(line) if c == "N")
    teak = deque(i for i, c in enumerate(line) if c == "T")
    while neem and teak:
        a = neem.popleft()
        b = teak.popleft()
        if a < b:
            neem.append(a + n)  # viz: nwin
        else:
            teak.append(b + n)  # viz: twin
    return "Neem" if neem else "Teak"


def main():
    line = sys.stdin.read().split()[0]
    print(last_wing(line))


main()
