Class `Ward` likho, jo sabse zyada danger score wale waiting patient ko bulaye jab scores badalte rahein.

- `void arrive(int id, int score)`: patient `id` wait shuru karta hai; sirf tab call hota hai jab `id` wait nahi kar raha.
- `void change(int id, int delta)`: `id` ke score mein `delta` jodo.
- `void leave(int id)`: `id` ghar chala jaata hai.
- `int call()`: **sabse zyada score** wala patient wait se nikalta hai; id lautaao, koi na ho to `-1`.

Jo wait nahi kar raha uspar `change` aur `leave` kuch nahi karte. Barabar score mein **pehle aaye** ko bulao; change se arrival time nahi badalta. Bulaaya ya gaya patient naye ki tarah phir aa sakta hai. Scores negative ya bahut bade ho sakte hain.
