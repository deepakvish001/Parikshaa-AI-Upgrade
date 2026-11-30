import sys


def overs_text(legal):
    # 6 legal balls make an over; the part after the dot is the legal balls of the over being bowled.
    return str(legal // 6) + "." + str(legal % 6)


def main():
    tokens = sys.stdin.readline().split()
    runs = 0
    wickets = 0
    legal = 0
    for tok in tokens:
        if wickets == 10:
            break  # all out: the rest of the line does not count
        if tok == "W":
            wickets += 1
            legal += 1
        elif tok == "wd":
            runs += 1
        elif tok[0] == "n":
            runs += 1  # the no-ball itself
            if len(tok) == 3:
                runs += ord(tok[2]) - ord("0")  # runs scored off the no-ball
        else:
            runs += ord(tok[0]) - ord("0")
            legal += 1
        overs = overs_text(legal)  # viz: ball
    sys.stdout.write(str(runs) + "/" + str(wickets) + " " + overs_text(legal) + "\n")


main()
