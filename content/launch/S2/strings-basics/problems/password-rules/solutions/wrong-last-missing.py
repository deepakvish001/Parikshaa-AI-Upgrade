import sys


# Wrong: checks every rule and overwrites the answer each time one fails, so it reports
# the LAST missing rule instead of the first one.
def check_password(p):
    answer = "STRONG"
    if len(p) < 8:
        answer = "SHORT"
    if not any("A" <= c <= "Z" for c in p):
        answer = "NO_UPPER"
    if not any("a" <= c <= "z" for c in p):
        answer = "NO_LOWER"
    if not any("0" <= c <= "9" for c in p):
        answer = "NO_DIGIT"
    if not any(c in "!@#$%^&*" for c in p):
        answer = "NO_SPECIAL"
    return answer


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(check_password(data[1 + k]) for k in range(t)))
