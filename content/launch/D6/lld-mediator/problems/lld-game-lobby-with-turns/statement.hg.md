**`Player` aur `Lobby` classes likho**: lobby seat deti hai, sab ready hon to game shuru karti hai, baari aage badhati hai aur nikal jaane walon ko sambhalti hai.

Do interfaces diye hue hain: `Guest` jisme `name()` aur `tell(news)` hai, aur `Table` jisme neeche ke pehle chaar methods hain.

`Lobby(seats, target)` ek `Table` hai. Jo pehla kaaran sahi baithe wahi return hota hai:

- `sit(guest)`: `again` (pehle se baitha hai), `playing` (game chal raha hai), `full`, ya `sat`. Naya guest sabke baad baithta hai aur ready nahi hota.
- `ready(name)`: `unknown` (baitha nahi hai), `playing`, `again` (pehle se ready), ya `ready`. Jab ab **kam se kam do** baithe hon aur **sab** ready hon, to game shuru hota hai aur jawab `started` hai.
- `play(name, points)`: `unknown`, `not-playing`, `not-your-turn`, ya points jud jaate hain: score `target` tak pahunche to `won`, warna `played` aur baari agli seat ko jaati hai, aakhri ke baad pehli ko.
- `leave(name)`: `unknown` ya `left`; seat hat jaati hai.
- `seated()`: naam, kram mein. `turn()`: kiski baari hai, ya `""`. `score(name)`: game na ho ya aisa naam na ho to `0`.

Game score `0` se shuru hota hai, aur pehli seat ki baari hoti hai. `won` ke baad koi game nahi chalta, sab apni seat par rehte hain, aur koi ready nahi hota.

`leave` ke baad:

- Game ke dauraan: sirf ek bacha ho to wo jeet jaata hai. Jaane wale ki baari thi to agli seat ko milti hai; warna baari jiski thi usi ki rehti hai.
- Game na ho: baaki ab kam se kam do hon aur sab ready hon, to game shuru hota hai.

Khabar guests ko seats ke kram mein milti hai: `joined:x` aur `left:x` baaki sabko, `start` aur `won:x` sabko, aur `turn` use jiski baari shuru hoti hai. Jaane wale ko aur kuch nahi milta. `left:x` us baat se pehle aata hai jo usse nikalti hai. **`turn` sabse aakhir mein bataya jaata hai**, jab baaki sab ho chuka ho: guest `tell` ke andar se hi `play` call kar sakta hai.

`Player(name, table)` ek `Guest` hai: `sit()`, `ready()`, `play(points)` aur `leave()` apne table se poochkar jawab return karte hain. `news()` pichhli call ke baad ki khabrein deta hai, sabse purani pehle.
