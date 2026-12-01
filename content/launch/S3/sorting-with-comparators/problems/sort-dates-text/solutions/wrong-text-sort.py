import sys

# Bug: sorts the lines as plain text. "DD-MM-YYYY" text order looks at the day first, so
# 01-12-2024 comes before 15-06-2024, and equal dates are then ordered by code, not input order.
lines = sys.stdin.read().split("\n")
n = int(lines[0])
rows = sorted(lines[1:1 + n])
sys.stdout.write("\n".join(rows) + "\n")
