import sys


def who_leads(g1, s1, b1, g2, s2, b2):
    # Return 1 if Red is ahead, 2 if Blue is ahead, 0 for a tie.
    red = [g1 + s1 + b1, g1, s1]
    blue = [g2 + s2 + b2, g2, s2]
    answer = 0 if red == blue else 1 if red > blue else 2  # viz: day
    return answer


def main():
    data = sys.stdin.read().split()
    words = ["TIE", "RED", "BLUE"]
    for i in range(int(data[0])):
        print(words[who_leads(*map(int, data[1 + 6 * i:7 + 6 * i]))])


main()
