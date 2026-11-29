import sys

# Wrong (too slow): the right rule, 1 + the number with more marks, but counted with a
# nested loop: n * n = 10^10 comparisons for 10^5 students.
data = sys.stdin.buffer.read().split()
n = int(data[0])
marks = [int(x) for x in data[1:1 + n]]
ranks = []
for k in range(n):
    above = 0
    for j in range(n):
        if marks[j] > marks[k]:
            above += 1
    ranks.append(1 + above)
sys.stdout.write(" ".join(map(str, ranks)) + "\n")
