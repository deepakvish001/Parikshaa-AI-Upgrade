## Samasya

**Kam se kam gaon wale nikaalo jinki shifts, har baar handover ke saath, poori raat chalein.**

```text
Input    Output
6 10 2   4
0 3
0 4
2 7
3 8
5 9
6 10
```

Chune hue log `0 4`, `2 7`, `5 9` aur `6 10` hain. Har ek pichhle ke jaane se kam se kam 2 minute pehle aata hai.

## Samasya samjho

- Pehla pehredaar minute 0 par aana chahiye.
- Handover do pehredaaron ke beech chahiye, raat ke ant me nahi.
- Theek `h` minute pehle aana chalta hai.

> **Note:** Agla kaun ho sakta hai, ye sirf current pehredaar ke jaane ke minute se tay hota hai. Der se jaane wala wo sab allow karta hai jo jaldi jaane wala karta hai.

## Hal tak pahuncho

### Example 1: handover ki wajah se ek aadmi zyada

L 10 aur h 2 lo, shifts `0 6`, `5 10` aur `3 7`. Bina handover ke `0 6` aur `5 10` kaafi hain. Handover ke saath `5 10` minute 4 ke baad aata hai, to pehle `3 7` lo; tab limit 5 hai aur `5 10` fit hai. Teen log.

**Kyun ye example?** Overlap maangte hi wahi shifts alag jawab deti hain.

### Brute force

Saari chains level by level khojo: har pehredaar ke baad har gaon wale ko agla bana kar dekho. 75000 logon par ye billions of checks hain.

### Optimal

Aane ke time se sort karo. Pehra `end` tak ho to `s ≤ end − h` wala koi bhi agla ho sakta hai; sabse bada `e` lo, kyunki usse sabse zyada raaste khule rehte hain. Limit sirf badhti hai, to ek pointer har aadmi ko ek baar padhta hai. Agar best `e` `end` se aage nahi, to -1 print karo.

## Code likho

Input padho, `fewestWatchers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:river-night-watch-handover-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `s ≤ end` likhna, jo bina handover wala sawaal hal karta hai.

**Range cover karte waqt sabse door pahunchane wala chuno, aur har extra niyam "kaun chuna ja sakta hai" wali shart me daalo.**
