## Samasya

**Jab ek sadak winch ho sakti hai, to har trip ki sabse chhoti engine strength batao.**

```text
Input   Output
6 5 4   2
1 2 3   6
2 3 8   0
3 4 2   -1
4 5 6
1 3 9
1 4
1 5
2 3
1 6
```

Trip 1 se 4 strength 2 par sadak 1-3 ko winch karke aur 3-4 chala kar ho jaati hai. Trip 1 se 5 ko sadak 4-5 ke liye 6 chahiye. Gaon 2 aur 3 padosi hain, to 0. Gaon 6 akela hai, to -1.

## Samasya samjho

- Winch wali sadak route par kahin bhi ho sakti hai.
- Strength `s` par driving ek hi group ke andar rehti hai.
- Ek pull do aise groups ke beech le jaata hai jinke beech sadak ho.

> **Note:** Siron ke beech seedhi sadak ho to strength 0 chahiye.

## Hal tak pahuncho

### Example 1: lamba raasta behtar hai

Gaon 1 se gaon 4 tak route A ki sadkein 1, 5, 5 aur route B ki 6, 2, 2 lo. Sabse chhoti steepest sadak A par hai, jahan ek winch ke baad 5 bachta hai. B par winch 6 le leta hai aur 2 bachta hai. Jawab 2.

**Kyun ye example?** Bina winch ke best route winch ke saath best nahi hota.

### Brute force

Har trip ke liye strengths order me try karke winch use hua ya nahi ke saath search karo. Bahut slow.

### Optimal

Strength `s` par trip tabhi ho sakti hai jab `a` aur `b` ek group me hon, ya koi sadak `a` ke group ko `b` ke group se jode. `s` badhne par ye sach rehta hai, to 0 try karne ke baad sadkon ki values par binary search karo. Sadkein sort karke group chains jodo, to kisi bhi strength par har group ek order ka tukda hai; uske sire range maximum se milte hain. Har position ke padosiyon ki positions merge sort tree me rakho. Phir ek check poochta hai ki pehle tukde ka koi padosi doosre tukde me hai ya nahi.

## Code likho

Input padho, `winchStrength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeep-ride-with-one-winch-pull-run]]

Time complexity O((m + q log m · log n) log n) hai aur extra space O((n + m) log n) hai.

Aam galti: sabse sasta route le kar uski sabse khadi sadak winch karna. Doosre route ki doosri sabse badi value chhoti ho sakti hai.

**Ek free edge connectivity ko "kya ye do components padosi hain" bana deti hai.**
