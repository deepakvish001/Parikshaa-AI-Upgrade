import sys


# Wrong: uses >= when it compares a run with the best, so a later run of the same length
# takes over and the LAST longest run wins a tie: coffee gives e 2 instead of f 2.
def longest_run(w):
    n = len(w)
    best_ch, best_len = w[0], 0
    i = 0
    while i < n:
        j = i
        while j < n and w[j] == w[i]:
            j += 1
        if j - i >= best_len:
            best_len = j - i
            best_ch = w[i]
        i = j
    return best_ch + " " + str(best_len)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(longest_run(data[1 + k]) for k in range(t)))
