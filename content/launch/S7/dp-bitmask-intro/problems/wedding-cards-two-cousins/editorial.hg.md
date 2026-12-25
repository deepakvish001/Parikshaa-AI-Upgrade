## Samasya

**Gharon ko do riders me aise baanto ki dheema wala jitna ho sake jaldi wapas aaye.**

```text
Input   Output
2       10
0 4 5
4 0 6
5 6 0
```

Dono ghar ek rider kare to 15 lagte hain. Ek-ek ghar lein to samay 8 aur 10 hain, to jawab 10 hai.

## Samasya samjho

- `t[a][b]` `a` se `b` ki ride hai, aur apna ghar point 0 hai.
- Har rider apne diye gharon se hokar ek round trip karta hai.
- Chhota karna hai dono trips me se bade samay ko.

> **Note:** Jis rider ke paas ghar nahi uska samay 0 hai, to ek hi rider saara kaam kar sakta hai.

## Hal tak pahuncho

### Example 1: do ghar ulti disha me

2 ghar lo jahan apne ghar se har ek tak 3 aur wapas 3 lagta hai, aur dono gharon ke beech 20. Ek rider ko 3 + 20 + 3 = 26 lagta hai. Do riders ko 6-6. Jawab 6 hai.

**Kyun ye example?** Yahan baantne se bahut fayda hai, jabki aapas me paas aur apne ghar se door gharon me bahut kam.

### Brute force

Gharon ka har order aur har kaatne ki jagah aazmao. 14 gharon me ye ek trillion se zyada cases hain.

### Optimal

Pehle ek table `dp[mask][last]` chalao: apne ghar se `mask` hokar `last` par khatam hone wali sabse tez ride. Ghar wapsi jodkar minimum lene se `trip[mask]` milta hai. Ek hi baar me saare groups bhar jaate hain. Phir har `m` ke liye ek rider `m` leta hai aur doosra baaki: sabse chhota `max(trip[m], trip[full − m])` rakho.

## Code likho

Input padho, `laterReturn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-cards-two-cousins-run]]

Time complexity O(2^n · n^2) hai aur extra space O(2^n · n) hai.

Aam galti: ek rider ka best tour nikaal kar aadha karna. Tour ko muft me do barabar round trips me nahi kaata ja sakta.

**Har subset ek baar hal karo, phir set ko uske complement ke saath jodo.**
