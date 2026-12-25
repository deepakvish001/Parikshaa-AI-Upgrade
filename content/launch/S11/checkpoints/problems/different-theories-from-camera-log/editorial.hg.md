## Samasya

**Log se codes ki kitni alag lists padh sakte ho jinme do padosi barabar na hon, ye gino.**

```text
Input     Output
4         5
1 2 1 1
```

`1 2 1 1` ke liye lists hain `1`, `2`, `1 2`, `2 1` aur `1 2 1`. List `1 1` allowed nahi hai.

## Samasya samjho

- Entries apne order me rakhi jaati hain; log me unka paas paas hona zaroori nahi.
- Codes ki ek hi list ek baar ginti hai, chahe kaise bhi chuni jaaye.
- Kam se kam ek entry rakhni hai.

> **Note:** Jawab modulo 1000000007 me hai, isliye har step ko usi range me rakho.

## Hal tak pahuncho

### Example 1: ek chhota log jisme ek code wapas aata hai

Log `2 3 2` lo. `2` ke baad ek theory hai, `2`. `3` ke baad theories hain `2`, `3` aur `2 3`. Aakhri `2` par, 2 par khatam hone wali lists hain `2`, aur kisi doosre code par khatam hone wali har list ke baad 2, yaani `2`, `3 2` aur `2 3 2`. Total 5 hai.

**Kyun ye example?** Code 2 wapas aata hai, aur 2 par khatam hone wali lists ka purana group badal diya jaata hai, usme joda nahi jaata.

### Brute force

Entries rakhne ka har tareeka try karo aur lists ek set me daalo. Har entry ke saath ye dugna ho jaata hai, isliye lagbhag 20 entries tak hi chalta hai, 100000 tak nahi.

### Optimal

Lists ko aakhri code se baanto aur `end[c]` rakho ki kitni `c` par khatam hoti hain. Jab log me `c` aaye, to `c` par khatam hone wali list ya to sirf `c` hai, ya kisi doosre code par khatam hone wali list ke baad `c`. Pehle bani har aisi list ab bhi available hai, isliye naya `end[c]` = `1 + total - end[c]` hai. Isme group ki saari purani lists aa jaati hain, to ye purani value ki jagah leta hai. Total me difference jodo.

## Code likho

Input padho, `countTheories` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:different-theories-from-camera-run]]

Time complexity O(n) hai aur extra space O(number of codes) hai.

Aam galti: Nayi value ko purane group me jod dena, jisse wahi list do baar ginti hai.

**Alag subsequences ke liye aakhri value se group banao aur value aane par wahi group dobara banao.**
