import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    stock, t = data[0], data[1]
    i, best, out = 2, 0, []
    for _ in range(t):
        kind = data[i]
        if kind == 1:
            k, w = data[i + 1], data[i + 2]
            i += 3
            served = min(k, stock // w)
            stock -= served * w
            out.append(f"{served} {stock}")
        elif kind == 2:
            k = data[i + 1]
            best = max([best] + data[i + 2:i + 2 + k])
            i += 2 + k
            out.append(str(best))
        else:
            stock += data[i + 1]
            i += 2
            out.append(str(stock))
    print("\n".join(out))


main()
