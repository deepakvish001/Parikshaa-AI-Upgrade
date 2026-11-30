# Rewrite from scratch: forget the starter and type both lines again, joined into one text block.
import sys

parts = sys.stdin.readline().split(" ")
name = parts[0].strip()
fee = parts[1].strip()
slip = "Student: " + name + "\n" + "Fee: Rs. " + fee + "\n"
sys.stdout.write(slip)
