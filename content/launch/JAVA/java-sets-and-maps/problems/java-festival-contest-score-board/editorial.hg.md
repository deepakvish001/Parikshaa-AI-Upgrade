## Samasya

**Totals badalte rahen, tab board sabse bada aur agla bada score kaise dhundhe?**

```text
Input         Output
7             10 2 zoya
add zoya 10   zoya 10
add amit 10   none
add kiran 4
top
above kiran
add zoya 0
above amit
```

Zoya aur Amit dono ke 10 hain, Zoya ke pehle se, isliye `top` `10 2 zoya` kehta hai. Kiran ke 4 hain aur upar agla score 10 hai. Zoya mein 0 jodne se kuch nahi hilta.

## Samasya samjho

- Ek score ke andar order us par pahunchne ka hai, board par aane ka nahi.
- Jo player score chhod kar lautta hai wo peechhe jaata hai.

> **Note:** `above` ko strictly bada score chahiye, isliye apna group kabhi jawab nahi hota.

## Hal tak pahuncho

### Example 1: wapas usi score par girna

P aur Q ko 8 mile. P ko 2 aur mile, phir 2 kat gaye. Q shuru se 8 par hai, P abhi pahuncha hai, isliye `top` `8 2 Q` hai.

**Kyun ye example?** P board par pehle aaya tha par ab aage nahi.

### Brute force

Har total ke saath us par pahunchne ka time rakho aur har sawaal par saare players khojo. `60000` events par ye `900` million steps tak pahunchta hai.

### Optimal

Do maps saath kaam karte hain. `total` player ka score turant deta hai. `byScore` ek `TreeMap` hai jo har score ke liye `LinkedHashSet` deta hai, jo aane ka order rakhta hai aur naam jaldi hatata hai. Badlav par naam purane set se nikalkar naye ke ant mein jaata hai. Khaali set delete hota hai, isliye `lastEntry` aur `higherEntry` ko sirf asli scores milte hain. Jaane hue player mein 0 jodne par turant return.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: khaali sets map mein chhod dena; tab sabse bade score mein koi hota hi nahi.

**Map mein groups hon to group khaali hote hi use phenk do.**
