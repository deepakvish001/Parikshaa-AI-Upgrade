import sys

# Brute force: copy the table. Every band is checked with both of its edges,
# so the order of the checks does not matter.
def grade_of(marks):
    if 90 <= marks <= 100:
        return "A"
    if 75 <= marks <= 89:
        return "B"
    if 60 <= marks <= 74:
        return "C"
    if 40 <= marks <= 59:
        return "D"
    return "F"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(grade_of(int(x)) for x in data[1:1 + t]))
