## Samasya

**Har naye farm ke baad sabse sasta centre point nikaalo, aur in sab points ke roz ke kharchon ko jodo.**

```text
Input   Output
4 1 3   10
10 1    10
2 1     20
20 2    10
5 4     124
```

Roz ke kharche 0, 8, 28 aur 88 hain, to aakhri line 124 hai. Utarne ka daam 3 aur chadhne ka 1 hai, to kam se kam teen chauthai cans centre par ya neeche hone chahiye.

## Samasya samjho

- `w` cans saath me paise dete hain, to farm `w` baar ginta hai.
- Dono directions ke daam alag hain.
- Barabar kharche wale flat hisse me sabse neeche wala point chahiye.

> **Note:** Centre ko 1 km upar karne se kharcha `a` guna neeche-ya-wahin ke cans minus `b` guna upar ke cans se badalta hai. Centre upar jaane par ye sirf badhta hai.

## Hal tak pahuncho

### Example 1: door ka ek farm jiske bahut cans hain

a = b = 1 lo aur 1 se 6 par ek ek can wale farms. Phir 100 par 20 cans wala farm judta hai. Point ko 3 se seedha 100 par jaana padta hai, kyunki 26 me se 20 cans wahan hain.

**Kyun ye example?** Isse dikhta hai ki ek arrival point ko kai farms ke paar le ja sakta hai.

### Brute force

Farms sorted rakho, rule wala pehla point dhoondo, phir saare kharche dobara jodo. 10^5 farms par ye arbon steps hain. Sum isliye poocha hai ki har roz ka kharcha sach me nikaalna pade.

### Optimal

Best point wo pehla farm point hai jahan `(a + b)` guna neeche-ya-wahin ke cans, `b` guna saare cans ke barabar ya zyada ho. Us point tak ke farms max-heap me aur baaki min-heap me rakho, dono taraf cans aur `x·w` ka sum bhi. Naya farm daalo, tops tab tak hilao jab tak rule kam se kam neeche wale farms se poora na ho, aur chaar sums se kharcha nikaalo. Ek farm zyada se zyada 20 cans laata hai, to bas kuch tops hilte hain.

## Code likho

Input padho, `centreReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chilling-centre-on-hill-road-run]]

Time complexity O(q · 20 · log q) hai aur extra space O(q) hai.

Aam galti: beech wala farm rakhna, ya bhaari farm judne ke baad sirf ek top hilana.

**Alag daam running median ko running hissa bana dete hain, aur do heaps koi bhi hissa sambhaal sakte hain.**
