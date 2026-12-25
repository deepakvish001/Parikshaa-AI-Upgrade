## Samasya

**Seemit size ka shelf kaise chalayein jiska order har request se badalta hai?**

```text
Input   Output
2 4     0
1 5     0
1 8     -1
1 5     8
1 3     3 5
```

5 do baar maangi gayi, isliye 8 sabse purani ho jaati hai aur 3 ko jagah chahiye to wahi store lautti hai.

## Samasya samjho

- Jo dawai shelf par nahi, uske liye kind `2` ya `3` kuch nahi karta.
- Expire hui dawai se khaali jagah pehle bharti hai, tab tak kuch nahi lautta.

> **Note:** line ka back agla jaane wala hai.

## Hal tak pahuncho

### Example 1: na bikne wali dawai

`cap = 2` lo, 4 phir 9 maango: line 9, 4 hai. 9 bik nahi rahi: line 4, 9. Ab 6 maango: shelf full hai, back par 9 hai, to 9 lautti hai aur line 6, 4 ban jaati hai.

**Kyun ye example?** send-back request na hoti to 4 jaati.

### Brute force

Line ko ek list mein rakho aur har baar front se dhoondo. Sahi hai, par 30000 dawaiyon aur 60000 requests par ye lagbhag arab nodes tak chalta hai.

### Optimal

Har node do jagah hota hai: doubly linked line mein aur ek hash chain mein. Hash table node dhoondti hai, aur `prev` aur `next` bina chale use nikaalne dete hain. Hilana matlab unhook, phir front ya back par push. Shelf se jaane wali dawai line aur chain dono se hatani hai, aur memory free karni hai.

## Code likho

Input padho, `ask` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) on average hai aur extra space O(cap) hai.

Aam galti: hash table se id hatana bhool jaana, to gayi hui dawai ab bhi maujood dikhti hai.

**Ek structure dhoondta hai, doosra order rakhta hai.**
