# Converts step by step, the way you say it aloud: days to hours, hours to minutes, minutes to seconds.
import sys

data = sys.stdin.read().split()
days = int(data[0])
hours = days * 24
minutes = hours * 60
seconds = minutes * 60
print(seconds)
