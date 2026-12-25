## Samasya

**Ring ke har move ke baad bus kis lap aur stop par hai, aur stop 0 kitna aage hai?**

```text
Input     Output
5 3       1 2 3
7 -9 -3   -1 3 2
          -1 0 0
```

Position 7, -2, -5 hoti hai. 5 stops par 7 lap 1 ka stop 2 hai. Position -2 lap -1 mein stop 3 par hai, to 2 stops aage hain. Position -5 lap -1 ka stop 0 hai.

## Samasya samjho

- Position zero se bahut neeche ja sakti hai.
- Lap neeche ki taraf round hota hai, zero ki taraf nahi.
- Stop aur aage ke stops kabhi negative nahi hote.

> **Note:** jab bus stop 0 par khadi ho, to `ahead` 0 hai, `m` nahi.

## Hal tak pahuncho

### Example 1: peeche jaati bus

8 stops aur position -11 lo. `-11 // 8` `-2` hai, kyunki -1.375 neeche round hota hai. Stop `-11 - (-2 * 8)` hai, yaani 5. Stop 0 tak bus ko 3 stops aur chahiye, aur `11 % 8` sach mein 3 hai.

**Kyun ye example?** ek poore chakkar se bhi neeche ki value dikhati hai ki neeche round karna fraction kaatne se alag kaise hai.

### Brute force

Position ke size ko `m` se divide karo, phir negative positions ko alag branches mein sambhalo: lap ka sign palto, kuch bacha ho to ek ghatao, aur stop doosri taraf se lo. Ye chalta hai, par har branch mein ek ki galti ka mauka hai.

### Optimal

Python mein `x // m` neeche round karta hai, aur `x % m` ka sign `m` jaisa hota hai, isliye positive `m` ke liye wo hamesha 0 se `m - 1` ke beech hota hai. Yahi lap aur stop hain. Aage ke stops wo hain jo `x` mein jodne par wo `m` se divide ho jaaye, yaani `-x % m`; stop 0 par ye bina kisi special case ke 0 hai. Python ke whole numbers kisi bhi size par exact hain, isliye kabhi float se mat guzro.

## Code likho

Input padho, `ring_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `int(x / m)` use karna, jo zero ki taraf kaatta hai aur badi positions par digits bhi kho deta hai.

**Python mein negative numbers par floor aur remainder pehle se mel khate hain, unhe seedha use karo.**
