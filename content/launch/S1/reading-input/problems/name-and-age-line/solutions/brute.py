# The literal way: take the line as text and walk it letter by letter.
# Everything before the space is the name; everything after it is the age.
import sys

text = sys.stdin.readline().rstrip("\n")
name = ""
age_text = ""
seen_space = False
for ch in text:
    if ch == " ":
        seen_space = True
    elif seen_space:
        age_text = age_text + ch
    else:
        name = name + ch
print(name + " is " + age_text + " years old")
