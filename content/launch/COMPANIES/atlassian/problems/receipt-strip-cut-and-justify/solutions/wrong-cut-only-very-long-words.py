import sys


def print_strip(w, words):
    # Return the list of lines, each exactly w characters.
    lines, pieces = [], []
    used = 0
    for word in words:
        start = 0
        while True:
            rest = len(word) - start
            need = used + 1 + rest if pieces else rest
            if need <= w:
                pieces.append(word[start:])  # viz: place
                used = need
                break
            free = w - used - 1 if pieces else w
            if free >= 3 and rest > w:
                pieces.append(word[start:start + free - 1] + "-")  # viz: cut
                start += free - 1
                used = w
            lines.append(justify(w, pieces))
            pieces, used = [], 0
    text = ".".join(pieces)
    lines.append(text + "." * (w - len(text)))
    return lines


def justify(w, pieces):
    gaps = len(pieces) - 1
    if gaps == 0:
        return pieces[0] + "." * (w - len(pieces[0]))
    base, extra = divmod(w - sum(map(len, pieces)), gaps)
    text = []
    for i in range(gaps):
        text.append(pieces[i] + "." * (base + (1 if i < extra else 0)))
    text.append(pieces[gaps])
    return "".join(text)


def main():
    data = sys.stdin.read().split()
    print("\n".join(print_strip(int(data[1]), data[2:])))


main()
