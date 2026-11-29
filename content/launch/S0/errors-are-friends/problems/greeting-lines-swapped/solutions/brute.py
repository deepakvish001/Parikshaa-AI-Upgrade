# The slow way: throw the starter away and rewrite everything from scratch,
# building both lines as one text, piece by piece, then writing it out.
import sys

name = sys.stdin.read().split()[0]
text = ""
text = text + "Good morning, "
text = text + name
text = text + "\n"
text = text + "Your class starts at 9"
text = text + "\n"
sys.stdout.write(text)
