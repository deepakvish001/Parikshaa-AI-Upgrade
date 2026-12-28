import sys


def after_card(ill, hit, alarm):
    # a village of 100000 people, each trying 100000 cards
    full = 100000
    sick = int(round(ill * full))
    h = int(round(hit * full))
    f = int(round(alarm * full))
    sick_red = sick_white = well_red = well_white = 0
    sick_red += sick * h
    sick_white += sick * full - sick * h
    well = full - sick
    well_red += well * f
    well_white += well * full - well * f
    out = []
    for bad, good in ((sick_red, well_red), (sick_white, well_white)):
        cards = bad + good
        out.append(bad / cards if cards > 0 else -1.0)
    return out[0], out[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        for _ in range(n):
            ill, hit, alarm = (float(x) for x in data[at:at + 3])
            at += 3
            print("%.6f %.6f" % after_card(ill, hit, alarm))


main()
