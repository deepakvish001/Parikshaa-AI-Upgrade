## Samasya

**Har slip ke saath kitaab ki jaankari kaise jodein aur match hui slips bhi ginein?**

```text
Input           Output
1               2
3 2             11 Fables 12
11 205          12 UNKNOWN -1
12 999          13 Comets 4
13 101
101 Comets 4
205 Fables 12
```

Sample 1 mein kitaab 205 aur 101 catalogue mein hain aur 999 nahi, to do slips milti hain aur beech wali mein `UNKNOWN` aur `-1` bharta hai.

## Samasya samjho

- Catalogue mein har kitaab zyaada se zyaada ek baar hai, isliye merge extra rows nahi banata.
- Report mein har slip aani chahiye, match na ho tab bhi.
- Ek missing number poore column ko float bana deta hai.

> **Note:** `how="left"` left table ka order rakhta hai, to sorting ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: catalogue se gayab entry

Slips 1 aur 2 lo, kitaab 7 aur 8 ki, aur catalogue mein sirf kitaab 8 hai, shelf 3 par. Inner merge mein ek row hai, slip 2 ki, to `found` 1 hai. Left merge mein do rows hain: slip 1 ka title aur shelf missing hai, slip 2 ka apna hai. Title mein `UNKNOWN`, shelf mein `-1` bharo, aur shelf ko wapas integer karo.

**Kyun ye example?** ye dikhata hai ki same tables se dono merge alag row ginti dete hain.

### Brute force

Har slip ke liye poora catalogue dekho aur match yaad rakho. Hazaaron slips aur kitaabon par ye haath se likhe laakhon steps hain.

### Optimal

`merge` lookup khud karta hai. Inner merge mein har match hui slip ki theek ek row hai, to uski length hi `found` hai. Left merge hi report hai: usme har slip hai, order mein. Khaali jagah `fillna` se bharo, aur `astype("int64")` se wo decimal point hatao jo missing values laayi thi.

## Code likho

Input padho, `fill_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + b) hai aur extra space O(m + b) hai.

Aam galti: `shelf` ko integer banaye bina left merge print karna, jisse `4` ki jagah `4.0` dikhta hai.

**Left merge tumhari table poori rakhta hai; inner merge batata hai kya match hua.**
