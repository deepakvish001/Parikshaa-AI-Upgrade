## Samasya

**Wo seconds gino jinka zone log se milti har journey me ek hi ho.**

```text
Input           Output
7 4             4
0 2 0 4 0 0 4
```

Seconds 2 aur 4 ke zones 2 aur 4 beech me zone 3 zabardasti banate hain. Zone 4 ke baad aur zone 2 se pehle wale seconds hil sakte hain, to sirf 4 seconds pakke hain.

## Samasya samjho

- `0` ka matlab pata nahi hai, zone 0 nahi.
- Likha hua second apne aap pakka hai.
- Deewarein 1 aur `m` bhi bag ko rokti hain.

> **Note:** Ek second ke possible zones hamesha ek lagataar range hote hain.

## Hal tak pahuncho

### Example 1: ek khaali kadam wala utaar

m = 9 aur log 6 0 0 4 lo. Doosra second 5 ya 6 ho sakta hai, teesra 4 ya 5. Sirf do likhe seconds pakke hain. 6 0 4 me beech wala 5 hi hoga.

**Kyun ye example?** Jis gap me extra time hai wahan azaadi hai; bina extra time wala gap sab fix kar deta hai.

### Brute force

Possible zones ka poora set rakhna n guna m hai, arab zones wale hall me bekaar.

### Optimal

Doori d par likha zone v sirf v−d se v+d allow karta hai. Har joda test karne ke bajaye hadein aage badhao: sabse chhota zone padosi ke sabse chhote minus 1 se kam nahi, sabse bada padosi ke sabse bade plus 1 se zyada nahi. Dono taraf ek ek pass kaafi hai. Koi chhoti had badi se upar nikle to -1. Warna barabar wale gino.

## Code likho

Input padho, `certainSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bag-tracker-certain-zone-secon-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf left wala likha second dekhna.

**Jab value har step me zyada se zyada ek badle, to do pass saari hadein de dete hain.**
