import sys


def look(card, kind):
    colon = card.find(":")
    if colon <= 0 or card.count(":") != 1:
        return None
    name, runs = card[:colon], card[colon + 1:]
    if runs == "" or any(ch not in "0123456789" for ch in runs):
        return None
    if any(ch in "0123456789" for ch in name):
        return None
    if int(runs) > (50 if kind == "junior" else 999):
        return None
    return name, int(runs)


def main():
    lines = sys.stdin.read().split("\n")
    marks = {"score": "", "notout": "*", "junior": "(j)"}
    for k in range(1, int(lines[0]) + 1):
        w = lines[k].split()
        card = w[2]
        if w[0] == "balls":
            card = w[2] + ":" + str(sum(int(ch) for ch in w[3]))
        got = look(card, w[1])
        if w[0] == "check":
            print("no" if got is None else "yes")
        elif got is None:
            print("no")
        else:
            print(got[0], str(got[1]) + marks[w[1]])


main()
