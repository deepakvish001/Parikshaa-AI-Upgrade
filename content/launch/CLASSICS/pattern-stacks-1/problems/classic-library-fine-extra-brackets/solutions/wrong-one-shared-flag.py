import sys

s = sys.stdin.read().strip()
seen = False
answer = "no"
for ch in s:
    if ch == "(":
        seen = False
    elif ch == ")":
        if not seen:
            answer = "yes"
            break
        seen = False
    elif ch in "+-*/":
        seen = True
print(answer)
