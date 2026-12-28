import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n = int(rows[at][0])
        at += 1
        value, text, behind, how = [], [], [], []
        for k in range(n):
            op, *rest = rows[at + k]
            if op == "leaf":
                value.append(float(rest[0]))
                text.append("%g" % float(rest[0]))
                behind.append({k})
                how.append("leaf")
                continue
            i = int(rest[0])
            if op.endswith("n"):
                v = float(rest[1])
                other, words, more = v, "%g" % v, {k, k + 0.5}
            else:
                j = int(rest[1])
                other, words, more = value[j], text[j], {k} | behind[j]
            plus = op.startswith("add")
            value.append(value[i] + other if plus else value[i] * other)
            text.append("(" + text[i] + (" + " if plus else " * ") + words + ")")
            behind.append(behind[i] | more)
            how.append("add" if plus else "mul")
        at += n
        print("%.6f %s %d" % (value[-1], how[-1], len(behind[-1])))
        print(text[-1])


main()
