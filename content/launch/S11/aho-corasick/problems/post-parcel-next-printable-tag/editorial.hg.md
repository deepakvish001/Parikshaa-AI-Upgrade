## Samasya

**Diye gaye tag ke baad aane wala usi length ka pehla allowed tag batao.**

```text
Input   Output
3 3 4   caa
abb
ac
ba
bb
bc
```

`ab` ya `a` rakhne se kaam nahi banta, aur `b` kahin nahi le jaata. Pehla letter `c` banta hai aur baaki `aa`, yaani `caa`.

## Samasya samjho

- Tag allowed hai jab koi bhi word uska tukda nahi.
- Purana tag khud manhoos ho sakta hai, to sirf uski saaf shuruaat rakhi ja sakti hai.
- Agla letter safe hona kaafi nahi: tag ko poori length tak pahunchna hai.

> **Note:** Tags ko automaton se padho; manhoos state wo hai jiske suffix me koi word ho.

## Hal tak pahuncho

### Example 1: ek safe letter jo jaal hai

Letters `a`, `b` aur words `ba`, `bb` ke saath length 2 ke tag `ab` ke baad sirf `b?` aa sakta hai. Letter `b` safe hai, par uske baad kuch safe nahi. To jawab `NONE` hai.

**Kyun ye example?** Ek-ek letter check karne wala `b` le lega aur phir atak jaayega.

### Brute force

Har tag kram se try karo. Do allowed tags ke beech beshumaar manhoos tags ho sakte hain.

### Optimal

Har safe state ke liye nikaalo ki uske baad zyada se zyada kitne safe letters aa sakte hain. Jin states se koi safe raasta nahi unhe ek-ek karke hatao, aur har hatayi state ko uski best agli state se ek zyada do. Jo states kabhi nahi hatti wo cycle tak pahunchti hain, to unki run endless hai. Naya tag purane ka jitna lamba ho sake utna prefix rakhta hai: jagah daayein se try karo, par sirf saaf prefix ke andar, aur har jagah purane se bade letters kram se. Letter tabhi chalta hai jab uski state me baaki letters ki jagah ho. Uske baad hamesha sabse chhota letter jodo jisse jagah kaafi rahe. Har jagah par zyada se zyada k koshishein hoti hain.

## Code likho

Input padho, `nextTag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-parcel-next-printable-tag-run]]

Time complexity O(k · L + k · n), L is the total length of the words hai aur extra space O(k · L + n) hai.

Aam galti: sirf ye dekhna ki agla letter safe hai. Wo aisi state me le ja sakta hai jahan se har raasta jaldi kisi word se takrata hai.

**Greedy choice se pehle jaan lo ki har state se kitna aage ja sakte hain.**
