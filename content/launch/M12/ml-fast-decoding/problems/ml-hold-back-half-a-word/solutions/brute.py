import sys


def send_safely(pieces, stops):
    text, sent, cut, out = "", 0, None, []
    for piece in pieces:
        if cut is None:
            for ch in piece:
                text = text + ch
                ends = [s for s in stops if text.endswith(s)]
                if ends:
                    cut = len(text) - max(len(s) for s in ends)
                    break
            safe = cut
            if cut is None:
                safe = len(text)
                for start in range(len(text)):
                    tail = text[start:]
                    if any(len(s) > len(tail) and s.startswith(tail) for s in stops):
                        safe = start
                        break
            out.append(text[sent:safe])
            sent = safe
        else:
            out.append("")
    out.append("" if cut is not None else text[sent:])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + n]
        at += n
        stops = data[at:at + m]
        at += m
        out = send_safely(pieces, stops)
        print(*[len(s) for s in out])
        print("".join(out) or "(nothing)")


main()
