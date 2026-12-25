import sys

def label(name, city="Pune", cod=0):
    # make city and cod keyword-only and accept extras
    return name


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        w = row.split()
        if w[0] == "bad":
            try:
                label(w[1], w[2])
                print("accepted")
            except TypeError:
                print("refused")
        else:
            named = dict(pair.split("=") for pair in w[3:])
            print(label(w[1], **named))


main()
