## Samasya

**Page par paanch ginti wali jaanch tay kram mein chalao aur pehli fail jaanch print karo, ya keep.**

```text
Input                                                Output
2                                                    keep
1                                                    repeats
The mill workers met on Monday to ask for more pay
3
Rates of rice and wheat today
Rates of rice and wheat today
Ask at the grain shop near the station
```

Page 1 mein 40 characters ke 11 words hain, ausat lambai 3.6 theek, koi symbol, dots ya repeat nahi: rakha gaya. Page 2 chaar jaanch paas karta hai, aur dohrayi line se 4 · 1 > 3 hota hai.

## Samasya samjho

- Word non-space characters ki run hai, isliye `--` bhi ek word hai.
- Har mark strict hai: theek mark par paas hai.
- Sirf pehli fail hui jaanch print hoti hai.

> **Note:** Asli cleaning pipelines bhi aise hi rules lagate hain: bahut chhota, ajeeb word lambai, bahut symbols, dots se kati lines, dohrayi lines. Ye saste hain, isliye kisi mehenge model se pehle arabon pages par chalte hain.

## Hal tak pahuncho

### Example 1: cricket scores ka ek page

Chaar score lines: "IND 245/6 (50) ...", "PAK 240/9 (50) ...", "SL 198 (46.2) ...", "BAN 201/8 (50) ...". W = 16, C = 59, ausat 3.7, theek. Symbols: slash, bracket aur dots, S = 24, aur 5 · 24 = 120 > 59, isliye faisla symbols, ellipsis jaanch se pehle jo bhi fail hoti.

**Kyun ye example?** Yahan do jaanch fail hoti hain, aur kram tay karta hai ki kaunsi print ho.

### Brute force

Character dar character words banao aur har line ko har pehli line se milao. 400 lines par ye ek page mein lagbhag 80,000 milaan hain, yahan chalega par bekaar mehnat.

### Optimal

Spaces par split karo, lambai aur symbols ek pass mein jodo, aur repeats ko set se lines minus alag lines nikaalo. Phir kram se sirf poore numbers se milao.

## Code likho

Input padho, `page_verdict` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total characters) hai aur extra space O(total characters) hai.

Aam galti: Do baar aayi line ko do dohrayi lines ginna. Sirf baad wali copy pehli line ko dohrati hai.

**Ek baar gino, poore numbers se milao, aur jaanch ka kram mat todo.**
