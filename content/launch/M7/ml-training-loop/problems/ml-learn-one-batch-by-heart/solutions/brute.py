import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        rate, bar, most = float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d + 1]])
            at += d + 1
        knobs = [0.0] * (d + 1)
        done = 0
        while True:
            misses = []
            for row in rows:
                guess = knobs[d]
                for j in range(d):
                    guess += knobs[j] * row[j]
                misses.append(guess - row[d])
            loss = sum(m * m for m in misses) / n
            word = ""
            if loss <= bar:
                word = "learned"
            elif loss > 1000000:
                word = "blown"
            elif done == most:
                word = "stuck"
            if word:
                print("%s %d %.6f" % (word, done, loss))
                break
            fresh = []
            for j in range(d + 1):
                slope = 0.0
                for row, m in zip(rows, misses):
                    slope += 2 * m * (row[j] if j < d else 1.0)
                fresh.append(knobs[j] - rate * slope / n)
            knobs = fresh
            done += 1


main()
