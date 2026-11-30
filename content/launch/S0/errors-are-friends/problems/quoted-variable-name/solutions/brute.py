# The slow way: throw the starter away and rewrite the program from scratch,
# writing each piece of the line to the output one after another.
import sys

name = sys.stdin.read().split()[0]
sys.stdout.write("Welcome")
sys.stdout.write(",")
sys.stdout.write(" ")
sys.stdout.write(name)
sys.stdout.write("!")
sys.stdout.write("\n")
