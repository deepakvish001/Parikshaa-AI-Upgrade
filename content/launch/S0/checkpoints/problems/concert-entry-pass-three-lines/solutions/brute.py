import sys
name, seat = sys.stdin.read().split()
for text in ['MUSIC NIGHT', 'Singer: ' + name, 'Seat: ' + seat]:
    sys.stdout.write(text + chr(10))
