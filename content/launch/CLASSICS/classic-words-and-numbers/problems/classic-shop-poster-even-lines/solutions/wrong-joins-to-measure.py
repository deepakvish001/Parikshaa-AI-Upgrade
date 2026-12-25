import sys


def justify(words, width):
    lines = []
    line = []
    for word in words:
        if line and len(".".join(line + [word])) > width:
            gaps = len(line) - 1
            if gaps == 0:
                lines.append(line[0] + "." * (width - len(line[0])))
            else:
                each, extra = divmod(width - len("".join(line)), gaps)
                text = "".join(line[k] + "." * (each + (k < extra)) for k in range(gaps))
                lines.append(text + line[-1])
            line = []
        line.append(word)
    text = ".".join(line)
    lines.append(text + "." * (width - len(text)))
    return lines


def main():
    data = sys.stdin.read().split()
    print("\n".join(justify(data[2:], int(data[1]))))


main()
