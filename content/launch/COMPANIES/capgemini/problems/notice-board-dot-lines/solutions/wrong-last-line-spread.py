import sys


def format_notice(words, width):
    # Return the list of finished lines, each exactly width long.
    lines = []
    start = 0
    n = len(words)
    while start < n:
        end = start + 1
        length = len(words[start])
        while end < n and length + 1 + len(words[end]) <= width:
            length += 1 + len(words[end])
            end += 1
        line = words[start:end]
        gaps = len(line) - 1
        if end == n and (gaps == 0 or len(lines) == 0):
            text = ".".join(line)
            text += "." * (width - len(text))
        elif gaps == 0:
            left = (width - length) // 2
            text = "." * left + line[0] + "." * (width - length - left)
        else:
            dots = width - length + gaps
            each, extra = divmod(dots, gaps)
            parts = [line[0]]
            for i in range(gaps):
                more = i < extra if len(lines) % 2 == 0 else i >= gaps - extra
                parts.append("." * (each + more) + line[i + 1])
            text = "".join(parts)
        lines.append(text)  # viz: line
        start = end
    return lines


def main():
    data = sys.stdin.read().split()
    width = int(data[1])
    print("\n".join(format_notice(data[2:], width)))


main()
