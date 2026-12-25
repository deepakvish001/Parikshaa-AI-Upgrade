Party ke jukebox me gaano ke numbers ki ek queue hai. Wo khaali shuru hoti hai aur use `q` commands milte hain:

- `ADD x`: gaana `x` queue ke **peeche** jud jaata hai.
- `NEXT x`: gaana `x` **aage** judta hai, to wo baaki se pehle bajta hai.
- `FLIP`: poori queue **ulti** ho jaati hai. Aakhri gaana pehla ban jaata hai.
- `PLAY`: aage wala gaana hat jaata hai aur uska number report hota hai. Queue khaali ho to `-1` report hota hai.

**Commands kram se chalao. Har `PLAY` ka jawab report karo, aur ant me queue me bache gaano ki ginti.**

Function `jukebox(commands)` likho jo reports kram se lautaye, aakhri item me bachi ginti.
