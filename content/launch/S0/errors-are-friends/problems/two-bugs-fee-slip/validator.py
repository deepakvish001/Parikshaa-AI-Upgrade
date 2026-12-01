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
if len(parts) != 2:
    fail("expected a name and a fee separated by one space")
name, fee = parts
if not 1 <= len(name) <= 20:
    fail(f"name length {len(name)} is outside 1..20")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in name):
    fail("name must have English letters only")
if not fee.isdigit() or (len(fee) > 1 and fee[0] == "0"):
    fail("fee must be a whole number without signs or leading zeros")
if not 1 <= int(fee) <= 100000:
    fail(f"fee {fee} is outside 1..100000")
