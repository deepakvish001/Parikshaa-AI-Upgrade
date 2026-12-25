import sys


def main():
    rows = sys.stdin.read().split("\n")
    wait, q = map(int, rows[0].split())
    end = None
    held = None
    out = []

    def settle(limit):
        nonlocal end, held
        while end is not None and end <= limit:
            if held is None:
                end = None
            else:
                out.append(f"{end} {held}")
                held = None
                end += wait

    for row in rows[1:q + 1]:
        w = row.split()
        t = int(w[0])
        settle(t)
        if w[1] == "call":
            if end is None:
                out.append(f"{t} {w[2]} {w[3]}")
                end = t + wait
            else:
                held = f"{w[2]} {w[3]}"
        elif w[1] == "flush":
            if held is not None:
                out.append(f"{t} {held}")
                held = None
                end = t + wait
        else:
            end = None
            held = None
    settle(10 ** 12)
    print("\n".join(out))


main()
