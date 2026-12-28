## Samasya

**Us program ko theek karo jo letters ke ek doosre ke baad aane ke tareeke se bill likhne wale ka naam batata hai.**

```text
Input    Output
1        0 -7.917172
2 1      1 -5.278115
dal
gud
dal gu
```

Dukaan 1 `dal` ka koi kadam nahi jaanti, isliye use har kadam par zyada se zyada 1/27 milta hai, aur dukaan 0 ko 1/14.

## Samasya samjho

- Kadam matlab ek symbol aur usse pehle wala; pehla symbol start mark ke baad aata hai.
- Naya kadam kam sambhav hai, namumkin kabhi nahi.
- Dukaan sirf comparison se chunti hai, par return kiya number bhi sahi hona chahiye.

> **Note:** Dono galtiyan ek hi jagah pahunchti hain: har dukaan ka chance 0.0, aur barabar values mein pehli le li jaati hai. Ek symptom, do wajah.

## Hal tak pahuncho

### Example 1: do dukaanein aur ek letter ka bill

Dukaan 0 ne `ab` likha, dukaan 1 ne `b` aur `b`, alpha 1 hai. Phata bill `b` hai. Start mark ke baad dukaan 0 ne ek `a` dekha hai: (0 + 1) / (1 + 27) = 0.036. Dukaan 1 ne do `b` dekhe hain: (2 + 1) / (2 + 27) = 0.103. Dukaan 1 jeetti hai, ln 0.103 = -2.269.

**Kyun ye example?** Purana program yahan dukaan 0 ko seedha zero deta hai, aur ek aur anjaan letter dukaan 1 ke saath bhi wahi karta.

### Brute force

Dictionary ke saath symbol by symbol chalna sahi hai, bas lambe bills aur kai dukaanon par Python mein dheema hai.

### Optimal

Har count mein `alpha` jodo aur har row ke total mein `alpha * V`, phir poori table ka logarithm ek baar lo. Bill apni entries chunta hai aur jodta hai. 100,000 symbols ka sum -300,000 ke aas paas ka number hai, jisme koi dikkat nahi.

## Code likho

Input padho, `whose_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s * symbols) hai aur extra space O(s * V^2) hai.

Aam galti: `alpha` sirf upar jodna. Tab kam purane bills wali dukaan ke chances ka jod 1 se zyada ho jaata hai.

**Ek anjaan cheez ko kabhi "kabhi nahi" mat kehne do, aur hazaar chhote numbers ko kabhi guna mat karo.**
