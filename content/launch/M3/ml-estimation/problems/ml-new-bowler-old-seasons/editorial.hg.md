## Samasya

**Dekhi hui balls se bowler ke chance ka belief update karo, phir uska mean, sabse oonchi jagah aur agli balls ke chances do.**

```text
Input              Output
2                  0.50000000 0.50000000 0.40000000 0.70000000
1.0 1.0 1 2 2 1    0.10000000 0.05555556 0.10000000 0.10000000
2.0 8.0 0 10 1 1
```

Do balls mein ek wicket flat belief ko θ(1 - θ) bana deta hai, isliye mean 0.5 rehta hai. Chance pakka 0.5 hota to do balls mein ek wicket ka chance 0.5 hota; yahan sirf 0.4 hai.

## Samasya samjho

- `a` aur `b` sach mein daali hui balls nahi hain, par pehle dekhe wickets aur misses ki tarah kaam karte hain.
- Sabse oonchi jagah kinaare par ho sakti hai, 0 ya 1 par.
- "Kam se kam `k`" mein `k` khud bhi hai.

> **Note:** Is forecast ko beta-binomial distribution kehte hain.

## Hal tak pahuncho

### Example 1: flat belief, aage do balls

a = b = 1 se shuru karo, kuch dekha nahi. Pehli ball ka chance 1/2 hai. Wicket ke baad belief ka mean 2/3 hai, isliye do wickets ka chance 1/2 · 2/3 = 1/3. Koi wicket nahi, uska bhi 1/3, isliye ek wicket ka bhi 1/3.

**Kyun ye example?** Teeno results barabar likely hain, fair coin ke 1/4, 1/2, 1/4 se bahut alag.

### Brute force

Ball by ball chalo aur har ginti ka chance rakho. 100,000 balls par ye paanch billion steps hain.

### Optimal

Nayi curve mein a aur b ki jagah A = a + wickets aur B = b + misses hain. Paas paas ki gintiyon mein ek chhote factor ka farq hai, isliye factors ke logs jodo. Sabse bada log ghatao, exp lo, aur sum se divide karo. Shuruaat kabhi bahut chhote number se nahi hoti.

## Code likho

Input padho, `bowler_forecast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Mean ko sach wala chance maan lena. Tab lambe achhe ya bure spells bahut zyada rare dikhte hain.

**Forecast ka average belief par lo; average se forecast mat karo.**
