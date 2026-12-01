import sys


# Wrong: skips every reading that is not positive, so the real zeros (an empty tank) are thrown away too.
def clean_list(a, n):
    w = 0
    for i in range(n):
        if a[i] <= 0:
            continue
        a[w] = a[i]
        w += 1
    return w


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
w = clean_list(a, n)
print(w)
print(" ".join(map(str, a[:w])))
