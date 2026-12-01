import sys


def main():
    tokens = sys.stdin.buffer.read().decode().split()
    q = int(tokens[0])
    out = []
    for t in range(q):
        a, b = tokens[1 + 2 * t], tokens[2 + 2 * t]
        pa, pb = a.split("."), b.split(".")
        verdict = "="
        for k in range(max(len(pa), len(pb))):
            x = pa[k].lstrip("0") if k < len(pa) else ""   # a missing part is 0; "" stands for 0
            y = pb[k].lstrip("0") if k < len(pb) else ""
            if x != y:   # viz: part
                # more digits means bigger; with equal length, the string order is the number order
                if (len(x), x) < (len(y), y):
                    verdict = "<"
                else:
                    verdict = ">"
                break
        out.append(verdict)   # viz: pair
    sys.stdout.write("\n".join(out) + "\n")


main()
