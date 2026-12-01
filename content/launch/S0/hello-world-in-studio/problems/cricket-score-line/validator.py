import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(token, lo, hi, what):
    if not token.isdigit() or not token.isascii():
        fail(f"{what} must be a whole number")
    if len(token) > 1 and token[0] == "0":
        fail(f"{what} has a leading zero")
    value = int(token)
    if not lo <= value <= hi:
        fail(f"{what} {value} is outside {lo}..{hi}")


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail("expected team, runs and wickets separated by single spaces")
team, runs, wickets = parts
if not 1 <= len(team) <= 10:
    fail(f"team length {len(team)} is outside 1..10")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in team):
    fail("team must have English letters only")
number(runs, 0, 999, "runs")
number(wickets, 0, 10, "wickets")
