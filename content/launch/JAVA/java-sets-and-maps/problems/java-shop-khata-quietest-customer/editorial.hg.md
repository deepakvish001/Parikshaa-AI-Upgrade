## Samasya

**Kaise hamesha pata ho ki kaun sa customer sabse der se shaant hai?**

```text
Input         Output
5             sita:20 ram:60
add ram 50    20
add sita 20
add ram 10
quiet 2
ask sita
```

Ram pehle aaya tha par baad mein phir udhaar liya, isliye Sita uske aage hai.

## Samasya samjho

- `add` aur safal `ask` naam ko shaanti ki line mein peeche bhejte hain.
- `has` aur `quiet` sirf dekhte hain.
- Balance `int` ki range se bahar ja sakta hai.

> **Note:** order aakhri touch ka hai, pehli entry ka nahi.

## Hal tak pahuncho

### Example 1: aisa dekhna jo ginti mein nahi aata

Amit 4 jodo, phir Bela 9. Order Amit, Bela hai. `has amit` `containsKey` use karta hai, to kuch nahi khisakta. `ask amit` `get` use karta hai: Amit ant mein jaata hai aur order Bela, Amit ho jaata hai. Ab `close` pehli entry hatata hai, Bela 9 ke saath, aur Amit akela bachta hai.

**Kyun ye example?** isse pata chalta hai ki kaunsi call key khiskati hai aur kaunsi nahi.

### Brute force

Naam touch order mein `ArrayList` mein rakho aur har touch par naam dhoondho. `30000` naam aur `30000` touches par lagbhag `10^9` comparisons.

### Optimal

`LinkedHashMap` constructor ka teesra argument `true` access order chalu karta hai: maujood key ka har `get`, `put` ya `merge` uski entry ko constant time mein ant mein le jaata hai. Isliye pehli entry hamesha sabse shaant hai. `quiet` `entrySet()` par chalta hai aur `k` ke baad rukta hai; chalne se order nahi badalta. `close` iterator se pehli entry leta hai aur `it.remove()` bulata hai. Us walk ke andar `get` mat bulana: access order mein wo map badal deta hai aur iterator exception deta hai.

## Code likho

Ek `Khata` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `has` ko `get(name) != null` se likhna, jo customer ko chupchaap peeche bhej deta hai.

**Access order mein `get` se padhna bhi badlaav hai.**
