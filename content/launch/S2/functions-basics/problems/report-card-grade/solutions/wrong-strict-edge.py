import sys


# Wrong: uses > instead of >=, so the lowest mark of each band (90, 75, 60, 40)
# falls into the band below it.
def grade_of(marks):
    if marks > 90:
        return "A"
    if marks > 75:
        return "B"
    if marks > 60:
        return "C"
    if marks > 40:
        return "D"
    return "F"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(grade_of(int(x)) for x in data[1:1 + t]))
