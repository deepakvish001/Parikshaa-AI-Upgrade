import sys


def build(line, letters, width, last):
    gaps = len(line) - 1
    if last or gaps == 0:
        text = ".".join(line)
        return text + "." * (width - len(text))
    each, extra = divmod(width - letters, gaps)
    parts = []
    for k in range(gaps):
        parts.append(line[k])
        parts.append("." * (each + (1 if k < extra else 0)))
    parts.append(line[gaps])
    return "".join(parts)


def justify(words, width):
    # Return the lines of the poster, each exactly width characters, dots as spaces.
    lines = []
    start = 0
    letters = 0
    for i, word in enumerate(words):
        if i > start and letters + len(word) + (i - start) >= width:
            lines.append(build(words[start:i], letters, width, False))
            start = i
            letters = 0
        letters += len(word)  # viz: take
    lines.append(build(words[start:], letters, width, True))
    return lines


def main():
    data = sys.stdin.read().split()
    print("\n".join(justify(data[2:], int(data[1]))))


main()
