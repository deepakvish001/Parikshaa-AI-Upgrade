**`Kinds` aur `TerrainMap` classes likho**, taaki ek tarah ki zameen badle to wo har map ki har tile par turant dikhe.

Class `TileKind(name, symbol, cost)` di hui hai. Wo `symbol()` aur `cost()` batati hai, yaani aisi tile par ek kadam ka daam, aur `change(symbol, cost)` use nayi values deta hai.

- `Kinds()` khaali shuru hota hai:
  - `define(name, symbol, cost)` naya kind banata hai aur true deta hai. Naam pehle se pata ho to wo **usi kind ko badalta hai** aur false deta hai.
  - `derive(name, from)` naya kind `name` banata hai, un values ke saath jo kind `from` ke paas abhi hain. Baad mein ek ko badalne se doosra nahi badalta. Jab `name` pehle se pata ho ya `from` anjaan ho, to wo false deta hai aur kuch nahi karta.
  - `get(name)` kind ka object deta hai, ek naam ke liye hamesha wahi, ya kuch nahi (`None`, `null`, `nullptr`) jab wo anjaan ho.
- `TerrainMap(kinds, rows, cols, name)` har tile par jaane hue kind `name` ke saath shuru hota hai. Rows aur columns `1` se ginte hain.
  - `set(row, col, name)` **ek tile** ko doosra kind deta hai aur true deta hai. Jab tile map ke bahar ho ya kind anjaan ho, to wo false deta hai aur kuch nahi karta.
  - `row(number)` ek row ke symbols ek text mein deta hai.
  - `cost(row, col)` ek tile ka abhi ka cost deta hai.
  - `total()` saari tiles ke abhi ke costs ka jod deta hai.

Kai maps ek hi `Kinds` istemal karte hain. Program khud bhi `get` se kind lekar us par `change` call karta hai; maps mein wo bhi dikhna chahiye.
