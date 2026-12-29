Gaano ki aisi queue par commands chalao jisme dono taraf jod sakte hain aur jo ulti ho sakti hai.

Queue khaali shuru hoti hai aur use `q` commands milte hain:

- `ADD x`: gaana `x` queue ke **peeche** judta hai.
- `NEXT x`: gaana `x` **aage** judta hai.
- `FLIP`: poori queue **ulti** ho jaati hai. Aakhri gaana pehla ban jaata hai.
- `PLAY`: aage wala gaana hat jaata hai aur uska number report hota hai. Queue khaali ho to `-1` report hota hai.

**Commands order se chalao. Har `PLAY` ka jawab report karo, aur ant me queue me bache gaano ki ginti.**

Function `jukebox(commands)` likho jo reports order se lautaye, aakhri item me bachi ginti.
