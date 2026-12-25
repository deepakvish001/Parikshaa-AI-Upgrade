import sys


def main():
    words = sys.stdin.read().split()
    at = 1
    plates = []
    out = []
    for _ in range(int(words[0])):
        if words[at] == "order":
            kind, qty = words[at + 1], int(words[at + 2])
            at += 3
            if kind == "roti":
                plates.append([7 * (qty - qty // 6), 2 * qty])
            elif kind == "rice":
                plates.append([30 * qty, 6 * qty])
            elif kind == "chai":
                plates.append([12 * qty, 0])
            else:
                out.append("no item")
                continue
            out.append(f"{len(plates)} {plates[-1][0]}")
        else:
            cmd, t = words[at], int(words[at + 1])
            at += 2
            if t > len(plates):
                out.append("no token")
                continue
            plate = plates[t - 1]
            if cmd == "ghee":
                if plate[1] == 0:
                    out.append("no ghee")
                    continue
                plate[0] += plate[1]
            out.append(str(plate[0]))
    print("\n".join(out))


main()
