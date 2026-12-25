import sys


def main():
    lines = sys.stdin.read().split("\n")
    prices, boxes, out = [], [], []
    for i in range(1, int(lines[0]) + 1):
        t = lines[i].split()
        c = t[0]
        if c == "p":
            prices.append(t[1])
            out.append(str(len(prices)))
        elif c == "b":
            boxes.append(t[1] + " " + t[2])
            out.append(str(len(boxes)))
        elif c == "P":
            out.append(prices.pop() if prices else "empty")
        elif c == "B":
            out.append(boxes.pop() if boxes else "empty")
        elif c in "DE":
            s = prices if c == "D" else boxes
            if s:
                s.append(s[-1])
            out.append(str(len(s)))
        else:
            a = prices[-1] if prices else "empty"
            b = boxes[-1] if boxes else "empty"
            out.append(a + " " + b)
    out += prices[::-1] + boxes[::-1]
    print("\n".join(out))


main()
