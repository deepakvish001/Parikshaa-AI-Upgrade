# Thinks all 3 readings are on the first line. input() reads only "4200",
# so the unpacking needs 3 values but gets 1: ValueError, the program crashes.
morning, noon, evening = map(int, input().split())
print(morning, noon, evening)
