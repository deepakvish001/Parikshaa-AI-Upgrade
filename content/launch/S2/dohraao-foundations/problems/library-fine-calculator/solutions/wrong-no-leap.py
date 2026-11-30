import sys

# Wrong: every year has 365 days and February always has 28, so any loan that
# runs over a 29 February is one day short.
MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def day_number(text):
    dd, mm, yyyy = int(text[0:2]), int(text[3:5]), int(text[6:10])
    return (yyyy - 2000) * 365 + sum(MONTH_DAYS[:mm - 1]) + dd - 1


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    borrowed = day_number(data[2 + 2 * k]) - day_number(data[1 + 2 * k])
    late = borrowed - 14
    fine = 0 if late <= 0 else 2 * min(late, 16) + 5 * max(0, late - 16)
    out.append(str(fine))
print("\n".join(out))
