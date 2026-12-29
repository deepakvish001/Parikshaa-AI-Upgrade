## Samasya

**Har dairy ke orders gino, jabki app ne sirf button dabane ki rows rakhi hain.**

## Samasya samjho

Table me order naam ki koi cheez nahi hai. Order ek kahani hai jo paas paas ki rows sunati hain: fail hua, atka, phir dabaya. Isliye pehle Nandini ke saath seedhe shabdon me rule tay hota hai, query uske baad likhi jaati hai.

> **Note:** Agle version ke liye app team se kaho ki har press ke saath ek order key bheje. Phir 15 minute wale rule ki zaroorat hi nahi rahegi.

## Hal tak pahuncho

V14 ko dekho: FAIL 10:00, TOUT 10:15, PAID 10:29, PAID 10:31, FAIL 18:00, FAIL 18:15:01. **Kyun ye example?** Isme poore 15 minute ka ek kadam hai, paid ke turant baad ek khareed hai, aur ek kadam 1 second zyada lamba hai.

Har try se ek hi sawaal poochho: kya tum apne pehle wali ki retry ho? Try 1 ke pehle koi nahi: nayi. Try 2 FAIL ke 900 second baad: retry. Try 3 TOUT ke 840 second baad: retry. Try 4 PAID ke baad: nayi. Try 5 PAID ke baad: nayi. Try 6 901 second baad: nayi. Nayi tries 1, 4, 5 aur 6 hain, yaani 4 orders.

## Code likho

`LAG` har van ke andar chalta hai. Pehli try ka `prev_st` NULL hai, condition true nahi hoti, aur `ELSE 1` use gin leta hai. Chain `PAID` par khatam hoti hai, isliye har paid order me theek 1 `PAID` row hai aur `paid_orders` bas unki ginti hai. `strftime('%s', …)` ke poore seconds `julianday` ki rounding se bachate hain.

[[code-tabs]]

## Jaancho aur seekho

900 aur 901 second ke kadam, ek hi second me 2 tries, aur ek dairy ki 2 vans ka saath saath dabna check karo. **Time complexity:** window ke andar sort ke liye `O(n log n)`. Nandini ko `orders` ke paas `tries` bhi dikhao: dono ke beech ki doori batati hai ki payment page kitna kharab hai.
