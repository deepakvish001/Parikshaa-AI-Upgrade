# Builds the whole screen as one text, one character at a time, then prints it once.
import sys

name = sys.stdin.read().split()[0]
screen = []
for ch in "Welcome to Parikshaa Studio":
    screen.append(ch)
screen.append("\n")
for ch in "Happy coding, ":
    screen.append(ch)
for ch in name:
    screen.append(ch)
screen.append("!")
screen.append("\n")
sys.stdout.write("".join(screen))
