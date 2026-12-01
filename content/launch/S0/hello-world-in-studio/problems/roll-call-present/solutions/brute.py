# Writes every small piece of the line with its own write call, in order, the most literal way.
import sys

r = int(sys.stdin.read().split()[0])
sys.stdout.write("Roll")
sys.stdout.write(" ")
sys.stdout.write(str(r))
sys.stdout.write(":")
sys.stdout.write(" ")
sys.stdout.write("Present")
sys.stdout.write("\n")
