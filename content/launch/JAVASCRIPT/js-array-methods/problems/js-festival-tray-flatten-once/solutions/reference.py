import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    out = []
    old = 0
    for i in range(int(lines[0])):
        parts = lines[i + 1].split()
        if parts[0] == "S":
            code = parts[1]
            if code[0] != "X":
                out.append(code)
                if code[0] == "R":
                    out.append("ACK-" + code)
        else:
            codes = parts[2:]
            old += len(codes)
            keep = [c for c in codes if c[0] != "X"]
            if keep:
                out.append(" ".join(["bundle"] + keep))
    print(len(out))
    for row in out:
        print(row)
    print("old", old)
main()
