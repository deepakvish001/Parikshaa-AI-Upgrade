import sys
import bisect


def main():
    lines = sys.stdin.read().split("\n")
    line_up = []
    kept = {}
    shot = 0
    for line in lines[1:int(lines[0]) + 1]:
        part = line.split()
        if part[0] == "S":
            shot += 1
            kept[shot] = int(part[1])
            bisect.insort(line_up, (kept[shot], shot))
        else:
            take = int(part[1])
            if take in kept:
                del line_up[bisect.bisect_left(line_up, (kept[take], take))]
                if part[0] == "X":
                    del kept[take]
                else:
                    kept[take] = int(part[2])
                    bisect.insort(line_up, (kept[take], take))
        print(line_up[(len(line_up) - 1) // 2][1] if line_up else -1)


main()
