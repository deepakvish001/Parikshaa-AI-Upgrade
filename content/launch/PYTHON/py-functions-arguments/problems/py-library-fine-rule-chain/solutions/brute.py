import sys

t = sys.stdin.read().split()
n = int(t[0])
rules = [(t[1 + 2 * i], int(t[2 + 2 * i])) for i in range(n)]
p = 1 + 2 * n
q = int(t[p])
p += 1
for _ in range(q):
    fine, m = int(t[p]), int(t[p + 1])
    p += 2
    for j in range(m):
        word, k = rules[int(t[p + j]) - 1]
        if word == "add":
            fine = fine + k
        elif word == "less":
            fine = fine - k if fine > k else 0
        elif word == "cap":
            fine = k if fine > k else fine
        else:
            fine = fine * 2
    p += m
    print(fine)
