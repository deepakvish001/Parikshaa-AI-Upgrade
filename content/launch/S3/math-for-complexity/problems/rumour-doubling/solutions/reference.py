import sys

out = []


def people_on_day(k):
    count = 1                      # viz: start
    for day in range(k):
        count = count * 2          # viz: double
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        k = int(data[1 + i])
        out.append(people_on_day(k))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
