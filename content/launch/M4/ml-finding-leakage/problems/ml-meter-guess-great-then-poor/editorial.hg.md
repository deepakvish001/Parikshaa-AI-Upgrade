## Samasya

**Har reading ke liye usi meter ki us se pehle ke `w` dinon ki readings ka average lo, aur kuch nahi.**

```text
Input     Output
1         5.000000 0.000000 0.000000 4.000000
4 2 0
7 3 9.0
7 1 4.0
3 2 5.0
7 2 6.0
```

Din 3 par meter 7 din 1 aur 2 le sakta hai, isliye 5; toota hua program din 2 aur 3 leta tha aur 7.5 bolta tha.

## Samasya samjho

- Window kal par khatam hoti hai, us din ki har row ke liye.
- Wo `day - w` se shuru hoti hai, aur wo din uska hissa hai.
- Jis meter ka past nahi, use `empty` milta hai, doosre meter ke numbers kabhi nahi.

> **Note:** Purani table mein aaj ke units pehle se hain, isliye galti dikhti nahi. Subah chhe baje wo hote hi nahi.

## Hal tak pahuncho

### Example 1: do meters, 3 dinon ki window

Meter 1 ke din 0 aur 1 par 10 aur 20 hain, meter 2 ka din 0 par 6. Meters ke beech doori 2 ho to keys 2, 3 aur 4 hain. 4 se teen kadam peeche 1 hai, isliye aaj ko hatakar bhi meter 2 ko `empty` ki jagah (10 + 20) / 2 = 15 milta. Doori 5 ho to keys 5, 6 aur 10 hain; 10 se peeche 7 tak kuch nahi hai.

**Kyun ye example?** Ye doosri shikayat ko teen rows mein dikha deta hai.

### Brute force

Har row ke liye saari rows par chalo. 40,000 rows par ye 1.6 billion steps hain.

### Optimal

Program ka idea wahi rakho: ek sorted key, do search, running sums. Teen jagah theek karo. Doori ban jaati hai sabse bada din plus `w` plus 1. Dono search `side="left"` lete hain: shuruaat mein `day - w` shaamil ho jaata hai, ant aaj se pehle rukta hai.

## Code likho

Input padho, `past_average` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf ant ko theek karna. Tab window ek din chhoti reh jaati hai, par cheating na hone se sahi lagti hai.

**Feature mein sirf wahi ho sakta hai jo andaza lagate waqt pata tha.**
