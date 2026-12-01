# Thinks the name and the age are on 2 separate lines.
name = input()         # reads "Ritika 14", the whole line
age = int(input())     # there is no second line: EOFError, the program crashes
print(name + " is " + str(age) + " years old")
