import sys


def main():
    import re
    data = sys.stdin.read().split()
    line = data[1]
    for _ in range(int(data[0]) - 1):
        line = "".join(str(len(m.group(0))) + m.group(1) for m in re.finditer(r"(\d)\1*", line))
    print(line)


main()
