import re
import sys

def read_note(note):
    pattern = r"\bRs ?([0-9]+)"
    values = re.findall(pattern, note)
    m = re.search(pattern, note)
    first = -1 if m is None else m.start(1)
    return len(values), sum(int(v) for v in values), first


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        print(*read_note(data[1 + i]))


main()
