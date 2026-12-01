# Takes all the words of the input as a list, finds where the "0" sits, and adds the part
# before it with sum(). No loop of our own: a more literal reading of "the numbers before the 0".
import sys

words = sys.stdin.read().split()
stop = words.index("0")
before = words[:stop]
print(sum(int(w) for w in before), len(before))
