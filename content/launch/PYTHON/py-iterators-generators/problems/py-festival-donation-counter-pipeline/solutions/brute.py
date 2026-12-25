import sys


def main():
    lines = sys.stdin.read().split("\n")
    a, b, q = map(int, lines[0].split())
    plans = [lines[1:1 + a], lines[1 + a:1 + a + b]]
    held = [[[] for _ in plans[0]], [[] for _ in plans[1]]]
    got = [[], []]
    for line in lines[1 + a + b:1 + a + b + q]:
        c, word = line.split()
        c = int(c) - 1
        ending = word == "end"
        moving = [] if ending else [int(word)]
        for i, stage in enumerate(plans[c]):
            name, v = stage.split()
            v = int(v)
            if name == "cut":
                moving = [x - v for x in moving if x - v > 0]
            elif name == "min":
                moving = [x for x in moving if not x < v]
            else:
                passed = []
                for x in moving:
                    held[c][i].append(x)
                    if len(held[c][i]) == v:
                        passed.append(sum(held[c][i]))
                        held[c][i] = []
                if ending and held[c][i]:
                    passed.append(sum(held[c][i]))
                    held[c][i] = []
                moving = passed
        words = []
        for x in moving:
            got[c].append(x)
            words.append(str(sum(got[c])))
        if ending:
            words.append("end:%d:%d" % (sum(got[c]), len(got[c])))
            got[c] = []
        print(" ".join(words) if words else "-")


main()
