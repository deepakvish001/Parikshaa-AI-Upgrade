# The slow way: throw the starter away and rewrite the program from scratch,
# keeping the number as the text that was typed and writing each piece in turn.
import sys

digits = sys.stdin.read().split()[0]
sys.stdout.write("Bus")
sys.stdout.write(" ")
sys.stdout.write(digits)
sys.stdout.write(" ")
sys.stdout.write("is leaving now.")
sys.stdout.write("\n")
