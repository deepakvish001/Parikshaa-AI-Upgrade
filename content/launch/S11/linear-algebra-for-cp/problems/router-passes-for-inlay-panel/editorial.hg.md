## Samasya

**Target ko sabse kam passes me banao aur unhe print karo.**

```text
Input   Output
3 3     2
110     101 110
011     011 011
101
```

Teesri row `101` pehli do ka XOR hai, to do patterns kaafi hain: `110` aur `011`. Row 3 dono leti hai.

## Samasya samjho

- Pass ek bikhra hua rectangle flip karta hai: chuni rows guna chune columns.
- Do baar flip cancel hota hai, to sab XOR hai.
- Passes ka order matter nahi karta.

> **Note:** Koi bhi sabse chhota set chalega, to tumhara jawab sample se alag ho sakta hai.

## Hal tak pahuncho

### Example 1: do patterns, chaar rows

Rows `1100`, `0011`, `1111`, `0000` lo. Pehli do patterns banti hain. Teesri unka XOR hai, to wo dono passes me judti hai, aur chauthi kisi me nahi. Do pass.

**Kyun ye example?** Isse dikhta hai ki sirf barabar rows hi muft nahi aati.

### Brute force

Har possible pass se saare panels step by step search karo. Sirf bahut chhote panels par chalta hai.

### Optimal

`k` passes me har row `k` column sets ka XOR hai, to `k` kam se kam rows ki rank hai. Rows ka basis is bound tak pahunchta hai. Har row ko basis se reduce karo aur note karo kaunse vectors lage. Kuch bacha to wo naya vector hai, aur row use bhi leti hai. Vector `k` pass `k` ka column set hai; jin rows ne use liya wo uska row set.

## Code likho

Input padho, `routerPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:router-passes-for-inlay-panel-run]]

Time complexity O(n · m · min(n, m) / 64) hai aur extra space O(n · m / 64) hai.

Aam galti: bhoolna ki naya vector laane wali row ko reduce karte waqt lage purane vectors bhi chahiye.

**Matrix ko jodne wale sabse kam rank-one tukde uski rank ke barabar hote hain.**
