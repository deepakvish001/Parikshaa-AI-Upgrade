def main():
    small = "abcdefghijklmnopqrstuvwxyz"
    big = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for _ in range(int(input())):
        k = int(input())
        label = input()
        shift = k % 26
        out = ""
        for ch in label:
            row = small if ch in small else big if ch in big else None
            if row is None:
                out += ch
                continue
            at = row.index(ch)
            for _step in range(shift % 26):
                at += 1
                if at == 26:
                    at = 0
            out += row[at]
            shift += 1
        print("[" + out + "]")


main()
