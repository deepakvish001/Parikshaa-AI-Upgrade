## Samasya

**Do tarah ke remotes ko har device ke saath chalne do, tab bhi jab wo ek hi device share karein.**

```text
Input            Output
12               on
tv hall          11
fan room         on
basic old hall   2
smart new room   5
press old        1
up old           5
press new        on 11
up new
jump new 9
mute new
mute new
show hall
```

Yahan wahi smart remote ke niyam ek fan se milte hain. Fan 9 ko 5 aur 0 ko 1 bana deta hai, aur remote wahi batata hai jo fan kehta hai.

## Samasya samjho

- `Remote` buttons ko device ke paanch methods mein badalta hai.
- `SmartRemote` aise niyam jodta hai jo har device ke liye sahi hain.
- Apni range aur band hone par kya hota hai, ye sirf device jaanta hai.

> **Note:** Remotes bridge ka ek hissa hain, devices doosra. Har hissa doosre ko chhue bina badhta hai.

## Hal tak pahuncho

### Example 1: common room mein ek TV aur do remotes

TV 10 par on hai. Smart remote mute karta hai, to 10 yaad rakhta hai aur 0 bhejta hai. Basic remote up karke 1 par le jaata hai. Smart remote down karta hai: pehle 10 bhejta hai, phir 9.

**Kyun ye example?** Beech mein doosra remote level badalta hai, isliye pehle ke andar likha note galat ho jaata.

### Brute force

`BasicTvRemote`, `SmartTvRemote`, `BasicFanRemote` aur `SmartFanRemote` likho. Tab mute ke niyam do classes mein hain, aur heater ke liye teesri mein bhi.

### Optimal

`Remote` ek `Device` rakhta hai aur har step se pehle usse poochta hai. `SmartRemote` use extend karta hai aur uske paas ek hi field zyada hai, yaad rakha level. Ek helper use wapas deta hai, jise `up`, `down`, `mute` aur `connect` share karte hain. Step khud `Remote` mein rehta hai.

```text
     Remote  ------ has a ------>    «interface» Device
  press, up, down                 isOn, power, level,
        ^                         setLevel, topLevel
        | extends                    ^     ^     ^
   SmartRemote                       |     |     |
  mute, jump, connect                Tv   Fan   Heater
  (keeps one level)                         (the program's)
```

## Code likho

Ek `SmartRemote` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a button hai aur extra space O(1) hai.

Aam galti: Level ya switch ki haalat remote mein rakhna. Ek remote ke saath chalta hai; do hon to ek ko pata nahi chalta ki doosre ne kya kiya.

**Jo cheez kisi baat ki maalik hai, sirf wahi use store kare.**
