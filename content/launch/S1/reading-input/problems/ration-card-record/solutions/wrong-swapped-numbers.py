import sys

c, f = map(int, sys.stdin.readline().split())   # wrong order: line 1 is "f c", not "c f"
name = sys.stdin.readline().rstrip("\r\n")
village = sys.stdin.readline().split()[0]
print("Card " + str(c))
print("Head: " + name + ", " + village)
print("Members: " + str(f))
