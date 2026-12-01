import sys

# Wrong: adds all 10 digits instead of the first 9, so a valid PNR like 1234567895 is
# reported as CHECKSUM (45 + 5 = 50, and 50 % 10 = 0 is not 5).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = data[k]
    if len(s) != 10:
        out.append("LENGTH")
    elif not all("0" <= c <= "9" for c in s):
        out.append("NOT_DIGITS")
    else:
        total = sum(ord(c) - ord("0") for c in s)
        out.append("VALID" if total % 10 == ord(s[9]) - ord("0") else "CHECKSUM")
sys.stdout.write("\n".join(out) + "\n")
