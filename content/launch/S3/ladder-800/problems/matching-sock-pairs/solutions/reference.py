import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        # A fresh count for every shipment, so colours of the last one never leak in.
        cnt = {}
        for _ in range(n):
            c = int(data[pos])
            a = int(data[pos + 1])
            pos += 2
            cnt[c] = cnt.get(c, 0) + a                                          # viz: add
        # Python integers never overflow; C++ and Java need 64-bit here.
        pairs = sum(v // 2 for v in cnt.values())
        extra = sum(v % 2 for v in cnt.values())
        out.append(f"{pairs} {extra}")                                         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
