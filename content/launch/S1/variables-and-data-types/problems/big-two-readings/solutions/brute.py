# Never turns the digits into numbers: copies each reading as text, digit by digit.
import sys

words = sys.stdin.read().split()
start_text = ""
for ch in words[0]:
    start_text += ch
end_text = ""
for ch in words[1]:
    end_text += ch
sys.stdout.write("Start: " + start_text + "\n" + "End: " + end_text + "\n")
