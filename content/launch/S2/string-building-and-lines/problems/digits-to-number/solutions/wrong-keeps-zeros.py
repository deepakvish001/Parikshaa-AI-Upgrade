import sys


# Wrong: prints the text s as it came in, so the leading zeros stay ("000250" instead of "250").
def clean_and_double(s):
    return s + " " + str(int(s) * 2)


data = sys.stdin.read().split()
t = int(data[0])
sys.stdout.write("\n".join(clean_and_double(data[1 + k]) for k in range(t)) + "\n")
