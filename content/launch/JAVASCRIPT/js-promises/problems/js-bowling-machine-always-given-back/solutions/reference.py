import sys


def main():
    rows = sys.stdin.read().split("\n")
    out = []
    for i in range(1, int(rows[0]) + 1):
        tm, tv, jm, jv, gm, gv = rows[i].split()
        log = ["T"]
        if tm == "bad":
            log.append(f"= bad {tv}")
        else:
            log += [f"J{tv}", "E", f"G{tv}", "D"]
            if gm in ("throw", "reject"):
                log.append(f"= bad {gv}")
            elif jm in ("throw", "reject"):
                log.append(f"= bad {jv}")
            else:
                log.append(f"= ok {jv}")
        out.append(" ".join(log))
    print("\n".join(out))


main()
