## Samasya

**Sabse chhote k positive numbers print karo jo register me nahi hain.**

```text
Input         Output
5 3           2 4 5
3 -1 1 7 -1
```

Positive entries 1, 3 aur 7 hain. 1 se ginte hue pehle teen numbers jo inme nahi, wo 2, 4 aur 5 hain.

## Samasya samjho

- Register sorted nahi hai, aur usme negatives, zeros aur repeats ho sakte hain.
- Sirf positive numbers khaali token ho sakte hain.
- Jawab me hamesha theek `k` numbers hote hain, aur wo `n` se kaafi aage ja sakta hai.

> **Note:** `n+1` jaisi badi entry khaali nahi hai, chahe pehli `n` jagahon me uski jagah na ho.

## Hal tak pahuncho

### Example 1: ek repeat aur n se badi entry

2, 2, 5, 1 lo aur k = 3. Rakhne ke baad jagah 1 aur 2 me 1 aur 2 hain, aur jagah 3 aur 4 galat hain, to 3 aur 4 khaali hain. 4 ke aage 5 maujood hai, to teesra 6 hai.

**Kyun ye example?** Repeat wale 2 se loop atakna nahi chahiye, aur 5 chhodna zaroori hai.

### Brute force

1 se upar har number try karo aur use poore register me dhoondho. 80000 entries aur utne hi numbers par ye arbon steps hain.

### Optimal

1 se n tak ki value `v` ka ghar jagah `v` hai. Jagah `i` ki value ko uske ghar swap karte raho jab tak ghar me kuch aur hai. Har swap ek value ko ghar pahunchata hai, to zyada se zyada n swaps. Ab har galat jagah ek khaali number hai. Aur chahiye to `n+1` se `n+k` wali entries mark karo aur upar chalte hue mark wale chhodo.

## Code likho

Input padho, `firstMissing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-first-missing-parcel-t-run]]

Time complexity O(n + k) hai aur extra space O(k) hai.

Aam galti: jagah n ke baad badi entries bhool jaana, ya do barabar values ko hamesha swap karte rehna.

**Jab values aur jagahon ki range ek ho, to array ko hi table bana lo.**
