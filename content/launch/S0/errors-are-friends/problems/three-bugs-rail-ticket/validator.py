import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail("expected a name, a train number and a coach separated by single spaces")
name, train, coach = parts
if not 1 <= len(name) <= 20:
    fail(f"name length {len(name)} is outside 1..20")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
if not train.isdigit() or not 10000 <= int(train) <= 99999:
    fail("train number must be a whole number from 10000 to 99999")
if len(coach) != 2 or not ("A" <= coach[0] <= "Z") or not coach[1].isdigit():
    fail("coach must be 1 capital letter followed by 1 digit")
