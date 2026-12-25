## Samasya

**Offers aise lo ki har raat lo se hi tak chowkidar hon, sabse kam kul fees par.**

```text
Input   Output
2 3     5
1 1
1 2
1 2 9
1 1 2
2 2 3
```

Har raat ek chowkidar chahiye, aur do chhote offers milkar lambe wale se saste hain.

## Samasya samjho

- Offer apna poora block dhakta hai ya kuch nahi.
- Har raat ki neeche wali aur upar wali dono seema hai.
- Kabhi ye namumkin bhi ho sakta hai.

> **Note:** Neeche wala aur upar wala niyam ulti taraf kheenchte hain, to saste offers ek-ek karke lene se phans sakte ho.

## Hal tak pahuncho

### Example 1: ek choice jise wapas lena padta hai

Teen raaton ko theek ek chowkidar chahiye. Offers 1-2 ka 1, 2-3 ka 1, raat 3 ka 10 aur raat 1 ka 3. Pehle 1-2 lene par raat 3 ke liye 10 dena padta hai, kul 11. Raat 1 aur 2-3 lene par 4.

**Kyun ye example?** Isse dikhta hai ki sabse sasta offer hamesha best plan me nahi hota.

### Brute force

Offers ke saare subsets aazmao aur har raat jaancho. 600 offers par ye namumkin hai.

### Optimal

Raaton ko line par rakho, end me ek extra point ke saath. Pehle point se aakhri tak `K` units bhejo. Liya gaya offer ek unit edge hai jo apne block ko phaand jaata hai, to line har raat `K` minus chowkidar le jaati hai. Dono niyam kehte hain ki raat `t` ki line edge par `K - hi_t` se `K - lo_t` tak units hon. Lower bound ko zabardasti bhejo aur node balance me likho: point `t` `hi_t - hi_(t-1)` deta hai, aur `K` kat jaata hai. Saare daam negative nahi, to potentials ke saath sabse saste raaste baar baar lene se jawab milta hai. Saari supply na ja sake to jawab -1 hai.

## Code likho

Input padho, `cheapestWatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mint-night-watch-guard-contrac-run]]

Time complexity O(F · (n + T) log(n + T)) hai aur extra space O(n + T) hai.

Aam galti: raat ke hisaab se greedy, ya bina reverse edges wali path search jo pehli choice wapas nahi le sakti.

**Floor aur ceiling wali coverage, bounds wala line flow hai.**
