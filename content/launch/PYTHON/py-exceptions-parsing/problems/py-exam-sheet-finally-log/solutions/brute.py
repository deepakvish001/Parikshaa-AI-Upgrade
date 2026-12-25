import re
import sys

rows = sys.stdin.read().split("\n")
for i in range(int(rows[0])):
    text = rows[i + 1]
    good = re.fullmatch(r"[+-]?[0-9]+(_[0-9]+)*", text) is not None
    if not good or int(text) < 0:
        print("redo: try except finally")
    elif int(text) == 0:
        print("absent: try finally")
    elif int(text) > 100:
        print("rejected: try else finally caught")
    else:
        word = "pass" if int(text) > 34 else "fail"
        print(word + ": try else finally")
