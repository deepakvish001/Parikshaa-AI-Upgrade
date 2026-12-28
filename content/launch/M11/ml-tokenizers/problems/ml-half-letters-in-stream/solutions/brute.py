import sys


def letter_at(data, at):
    for size in range(1, 5):
        try:
            text = bytes(data[at:at + size]).decode("utf-8")
        except UnicodeDecodeError:
            continue
        if len(text) == 1:
            return ord(text), size
    return None


def may_grow(rest):
    for more in ([128], [143], [160], [128, 128], [144, 128], [160, 128], [128, 128, 128], [144, 128, 128]):
        found = letter_at(rest + more, 0)
        if found and found[1] == len(rest) + len(more):
            return True
    return False


def read_all(data, ended):
    out, at = [], 0
    while at < len(data):
        found = letter_at(data, at)
        if found:
            out.append(found[0])
            at += found[1]
        elif not ended and len(data) - at < 4 and may_grow(data[at:]):
            break
        else:
            out.append(65533)
            at += 1
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m = data[at]
        at += 1
        seen, shown = [], 0
        for _ in range(m):
            seen += data[at + 1:at + 1 + data[at]]
            at += 1 + data[at]
            out = read_all(seen, False)
            print(len(out) - shown, *out[shown:])
            shown = len(out)
        out = read_all(seen, True)
        print(len(out) - shown, *out[shown:])


main()
