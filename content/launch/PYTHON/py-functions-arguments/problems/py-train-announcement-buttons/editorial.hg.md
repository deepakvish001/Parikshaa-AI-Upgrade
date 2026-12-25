## Samasya

**Har button apni train yaad rakhe aur latest delay bhi dekhe, ye kaise ho?**

```text
Input      Output
1 1 5      buttons 1
Mail 600   Mail 605
call 1
```

`600` par ek train hai aur board par `5`, to button `605` bolta hai.

## Samasya samjho

- Naam ke baad wala number us pal ki delay use karta hai.
- Tumhare function ke return ke baad `trains` list kisi kaam ki nahi.

> **Note:** ek value jaldi fix karni hai aur doosri der se padhni hai.

## Hal tak pahuncho

### Example 1: teen line ka jaal

`fs = [lambda: t for t in [1, 2, 3]]` likho. `fs[0]()` `3` deta hai, `1` nahi. Teeno functions ek hi variable `t` share karte hain, aur chalte waqt usme `3` hai. Helper `keep(t)` se `lambda: t` return karo to har call ka apna `t` hota hai, aur `fs[0]()` `1` deta hai.

**Kyun ye example?** helper call har item ke liye naya local naam banati hai.

### Brute force

Timetable ki copy rakho aur har dabane par number se dekho. Chalta hai, par yahan driver ko functions ki list chahiye.

### Optimal

Har train ke liye ek baar helper `button(name, minute)` call karo aur usse andar wala function return karao. Uske `name` aur `minute` sirf usi call ke hain. Delay copy mat karo: andar wala function har baar `board["delay"]` padhta hai, isliye badlav dikhte hain.

## Code likho

Input padho, `make_announcers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: lambda ko seedha loop mein likhna, ya delay ko andar wale function ke bahar padhna.

**Closure naam yaad rakhta hai, unki purani values nahi.**
