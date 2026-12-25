## Samasya

**Kam se kam entries badlo taaki kisi route ka load kabhi na ghate.**

```text
Input         Output
6 2           1
5 1 2 3 6 4
```

Routes (5, 2, 6) aur (1, 3, 4) hain. Doosra pehle se sahi hai. Pehle me ek change chahiye, kyunki 5 aur 6 rakhna hi sabse zyada rakhna hai.

## Samasya samjho

- Trips `i`, `i+k`, `i+2k` aur aage ek hi route ke hain.
- Ek route par barabar load chalta hai.
- Badli hui entry koi bhi poora number ho sakti hai.

> **Note:** Routes aapas me kabhi compare nahi hote, to jawab har route ke jawab ka jod hai.

## Hal tak pahuncho

### Example 1: ek kharab entry

Ek route lo jisme loads 2, 9, 3, 4, 5 hain. 2, 3, 4, 5 rakhne par sirf 9 badalta hai, 2 se 3 ke beech kisi number me. 9 rakhte to teen changes lagte.

**Kyun ye example?** Isse dikhta hai ki left se jo fit ho use rakhte jaana kharab choice ho sakti hai.

### Brute force

Rakhne wali entries ka har set try karo aur har route jaancho. Ye 2 ki power `n` sets hain, lagbhag bees entries ke aage bekaar.

### Optimal

Ek route par jo entries nahi badli, wo kabhi ghatni nahi chahiye. Aisa koi bhi set rakha ja sakta hai, kyunki baaki entries ko paas wali rakhi entry ke barabar kar do. To changes, route ki lambai minus uski sabse lambi never-dropping subsequence hai. Ise sabse chhoti possible aakhri values ki list se nikaalo: nayi value se badi pehli value badlo, ya end me jodo. Har entry par ek binary search.

## Code likho

Input padho, `fewestChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-changes-k-apart-run]]

Time complexity O(n log(n/k)) hai aur extra space O(n/k) hai.

Aam galti: barabar value ko bhi badal dena, jisse barabar loads drop gin liye jaate hain.

**Sabse kam badalna hai to sabse zyada rakho.**
