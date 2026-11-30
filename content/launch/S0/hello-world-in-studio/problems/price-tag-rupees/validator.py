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
    fail(f"expected an item and a price separated by one space, got {len(parts)} parts")
item, price = parts
if not 1 <= len(item) <= 15:
    fail(f"item length {len(item)} is outside 1..15")
if not all("a" <= c <= "z" or "A" <= c <= "Z" for c in item):
    fail("item must have English letters only")
if not price.isdigit() or not price.isascii() or price[0] == "0":
    fail("price must be a positive whole number with no leading zero")
if not 1 <= int(price) <= 100000:
    fail(f"price {price} is outside 1..100000")
