import sys

# Plainly correct: insertion sort that compares (year, month, day) as 3 numbers and moves a file
# only past files that are strictly newer, so equal dates keep their input order. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
files = []
for i in range(n):
    date, code = data[1 + 2 * i], data[2 + 2 * i]
    d, m, y = (int(x) for x in date.split("-"))
    files.append(((y, m, d), date + " " + code))
done = []
for f in files:
    k = len(done)
    while k > 0 and done[k - 1][0] > f[0]:
        k -= 1
    done.insert(k, f)
print("\n".join(text for _, text in done))
