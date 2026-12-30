## Samasya

**Circle par kisi position par ya uske baad ka pehla point dhoondho, aur naapo ki circle ka kitna hissa kis server ka hai.**

```text
Input          Output
10             m1 kamal
101 3          m7 gulab
kamal 2        m16 champa
gulab 1        champa holds 72
champa 2       gulab holds 2
find m1        kamal holds 27
find m7
find m16
share champa
share gulab
share kamal
```

`m16` 97 par baitha hai aur itna bada koi point nahi hai. Circle band hota hai, isliye sabse pehla point, 21 wala `champa`, use leta hai.

## Samasya samjho

- Key aur server ek hi function use karte hain, isliye jise bhi servers ki list pata hai wo bina pooche wahi owner nikalta hai.
- Point apne peeche ke tukde ka jawab deta hai: pichhle point ke theek baad se khud tak.
- Zyada points se taaqatwar machine ko zyada tukde milte hain, isliye zyada keys bhi.

> **Note:** Ek position par do points ka niyam chhota lagta hai, par uske bina do programs ek hi order ko alag servers par bhej sakte hain.

## Hal tak pahuncho

### Example 1: 101 ke circle par teen points

Points 10 (`a`), 40 (`b`) aur 90 (`a`) par. `b` ke paas 11 se 40, yaani 30 positions. `a` ke paas 41 se 90, yaani 50 positions, aur 91 se 100 ke saath 0 se 10, yaani 21 positions. 30 + 50 + 21 = 101.

**Kyun ye example?** Jod ek achchi jaanch hai: har position ka theek ek owner hai, circle ke ant ke paar bhi.

### Brute force

Position se ek ek kadam chalo jab tak point na mile. Yahan zyada se zyada 1012 kadam hain; asli ring me aksar 2^32 ya zyada positions hoti hain.

### Optimal

Points ko position se naam ke dict me rakho, tie par chhota naam. Positions ek baar sort karo. `bisect_left` pehli position deta hai jo key ki position se chhoti nahi hai; aisi koi na ho to pehli lo. Shares ke liye har point me se uske pichhle ko ghatao; pehle point ka pichhla aakhri point hai, `size` ghata kar.

## Code likho

Ek `Ring` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log p) per key, for p points hai aur extra space O(p) hai.

Aam galti: Ghoom kar aana bhool jaana. Program lagbhag saari keys par sahi hota hai aur sirf aakhri point ke baad galat, isliye chhota test ise nahi dikhata.

**Ring par key agle point ki hoti hai, aur aakhri ke baad pehla aata hai.**
