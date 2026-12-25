Gaon ke mele mein ek lambi seedhi gali hai. Poori shaam stalls khulte aur band hote rehte hain. Metre `x` par khada visitor sabse paas ka khula stall chahta hai, par zyada se zyada `r` metre chalta hai.

**Class `StallLane` likho** jisme teen methods hon:

- `void open(int pos, String name)`: metre `pos` par `name` naam ka stall khulta hai. Agar wahan pehle se stall hai, to naya uski jagah le leta hai.
- `void close(int pos)`: `pos` wala stall band hota hai. Agar wahan koi nahi, to kuch nahi hota.
- `String find(int x, int r)`: `x` ke sabse paas wale khule stall ka naam, jiski doori zyada se zyada `r` ho. Do stalls barabar paas hon to chhoti position wala lo. Koi stall itna paas na ho to `"none"` return karo.

Class ke aas paas ka program events padhta hai aur har `find` ka jawab print karta hai.
