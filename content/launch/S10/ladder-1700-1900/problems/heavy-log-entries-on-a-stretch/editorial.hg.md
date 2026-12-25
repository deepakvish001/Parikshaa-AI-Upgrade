## Samasya

**Har shift me wo bags gino jo shift ke andar apni flight ke sab pehle bags se strictly bhaari hain.**

```text
Input       Output
5 3         4
1 2 1 1 2   2
5 4 3 6 9   4
1 5
3 4
2 5
```

Bag 3 ka wazan 3 hai aur usi flight ke bag 1 ka 5. To jis shift me bag 1 hai usme bag 3 chhootta hai, baaki me likha jaata hai.

## Samasya samjho

- Record sirf shift ke andar dekha jaata hai, to wahi bag ek shift me likha aur doosri me chhoda ja sakta hai.
- Barabar wazan kaafi nahi: bag strictly bhaari hona chahiye.
- 40000 bags aur shifts par har shift par chalna bahut slow hai.

> **Note:** Shift kitni bhi lambi ho, har bag ka faisla ek hi pehla bag karta hai.

## Hal tak pahuncho

### Example 1: ek flight, chaar bags

Wazan 4, 7, 6, 8. Bag 3 ko bag 2 rokta hai, baaki ko koi nahi. Shift 1 se 4 me 3 bags likhe jaate hain. Shift 3 se 4 me bag 2 nahi hai, to dono likhe jaate hain.

**Kyun ye example?** Left end rokne wale bag ke aage jaate hi wahi bag 3 chhode hue se likha hua ban jaata hai.

### Brute force

Har shift me chalte hue har flight ka sabse bhaari wazan rakho. Kharch shift ki lambai jitna hai, kul karib 1.6 billion steps tak.

### Optimal

`block[i]` usi flight ka sabse paas wala pehla bag maano jiska wazan kam se kam `w[i]` ho. Har flight ka ek stack ise deta hai: halke bags pop karo, top hi block hai. Bag `i` `[l, r]` me tabhi chhootta hai jab `block[i] ≥ l`, aur tab `block[i] < i ≤ r` bhi hota hai. To jawab lambai `r − l + 1` me se `r` tak ke un bags ki ginti ghata kar aata hai jinka block kam se kam `l` hai. `r` ko left se right sweep karo, Fenwick tree me position `block[r]` par 1 jodo, aur `r` par khatam hone wali shifts ka jawab do.

## Code likho

Input padho, `heavyLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heavy-log-entries-on-a-stretch-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sirf flight ke pichhle bag se compare karna. 9, 1, 2 me aakhri bag record lagta hai lekin 9 use rokta hai.

**Jab "apne group me pehla bada" left end par tika ho, to har item ko rokne wala ek pehla item dhoondho.**
