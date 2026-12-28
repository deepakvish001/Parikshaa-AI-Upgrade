## Samasya

**Diye gaye rule se bahut saari shops ki ginti ek chhote shared board par rakho, phir use padho, waada ki hui limit do aur dekho asal mein galti kitni hai.**

```text
Input       Output
1           3 1 1
4 3 2 3 7   6.342658 0
1 4 1 5
2 1 1 3
1 4 2
1 2
0 1
```

Shop 4 row 0 mein shop 1 ke saath cell share karti hai par row 1 mein akeli hai, isliye reading 1 hai, jo uska asli total hai. Shop 2 kabhi nahi aayi, phir bhi uske dono cells doosron ne bhare hain aur reading 1 hai.

## Samasya samjho

- Reading zyada ho sakti hai, kam kabhi nahi.
- Sabse bura excess har aayi hui shop ko dekhta hai, asked ho ya na ho.
- Limit mein saare amounts ka jod aata hai, scans ki ginti nahi.

> **Note:** Limit random `a` aur `b` ke liye zyadatar shops ka waada hai. Sabse bura excess phir bhi usse upar ja sakta hai.

## Hal tak pahuncho

### Example 1: ek cell pehle se upar

Ek shop ke cells mein 7 aur 2 hain aur wo 3 parcels deti hai. Reading 2 hai, isliye nayi value 5. 2 wala cell 5 ban jaata hai; 7 wala waise hi rehta hai.

**Kyun ye example?** Dono mein 3 jodne se 7 ka 10 ban jaata, jabki shop usmein se sirf 5 ka hisaab de sakti hai.

### Brute force

Har column chalne ke andar nikalo aur har shop ka asli total saare scans dobara dekh kar jodo: 40,000 scans aur hazaaron shops matlab karodon steps.

### Optimal

Columns sirf id par depend karte hain, isliye saari ids ka hash ek array step mein nikalo; product 2.2 · 10^18 se neeche rehta hai aur 64 bits mein aa jaata hai. Chalna sach mein loop hai, kyunki har scan pichhle scans ka likha padhta hai; yahan plain lists ek ek array cell se tez hain. Phir `np.unique` shops deta hai, unke total ek baar jud jaate hain, aur saari readings ek indexing step se aati hain.

## Code likho

Input padho, `board_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) r + n log n) hai aur extra space O(r (w + n)) hai.

Aam galti: Likhte likhte sabse chhota cell dobara nikalna. Pehli baar likhne ke baad wo badh chuka hota hai, aur agle cells do baar badh jaate hain.

**Hash ek saath, chalna kram se, sabse chhota padho, aur jahan ho sake galti naapo.**
