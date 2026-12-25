## Samasya

**Baad ke neeche sabse bada rectangle nikaalo jab zyada se zyada ek takhta tay unchai wale spare se badla ja sake.**

```text
Input       Output
5 6         20
5 5 1 5 4
```

Unchai 1 wala takhta baad ko do hisson me kaatta hai. 6 wala spare uski jagah aata hai, phir har takhta kam se kam 4 uncha hai, to area 4 × 5 = 20 hai.

## Samasya samjho

- Poster zameen par khada hai aur saath wale takhton ko dhakta hai.
- Spare ki unchai tay hai, to badli hui jagah par poster `spare` se uncha nahi ho sakta.
- Baad ko bina badle rakhna bhi chalta hai.

> **Note:** Unchai t ka poster us run me aata hai jiske saare takhte t tak pahunchte hon, ya sirf ek t se chhota ho aur t spare se bada na ho.

## Hal tak pahuncho

### Example 1: do chhote takhte aur ek spare

Unchai 6 1 6 1 6 6 aur spare 5 lo. Sirf ek chhota takhta badal sakta hai. Doosra 1 badlo: run 6, 5, 6, 6 chaar takhton par unchai 5 deta hai, area 20. Lamba run dono chhote takhton ko paar nahi kar sakta.

**Kyun ye example?** Isse dikhta hai ki run me poster se neeche ek hi takhta ho sakta hai, aur spare ki unchai khud best unchai ho sakti hai.

### Brute force

Har run lo aur uska sabse chhota aur doosra chhota takhta yaad rakho. Ye sahi hai, par 100000 takhton me 5 billion run hote hain.

### Optimal

Wo takhta chuno jo unchai t tay karta hai. Agar t spare se upar hai to dono taraf pehle chhote takhte tak ki usual chaudai lo. Agar t spare tak hai to ek chhota takhta paar ho sakta hai: ek taraf doosre chhote takhte tak jao aur doosri taraf pehle tak. Do stacks ek hi pass me dono dete hain, pehle stack se nikla takhta doosre me intezaar karta hai. Aakhir me t = spare ko aise sliding run se aazmao jisme zyada se zyada ek chhota takhta ho.

## Code likho

Input padho, `biggestPoster` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fence-poster-one-spare-plank-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf sabse chhota takhta badalna, spare wali unchai bhool jaana, ya area 32-bit me rakhna.

**Ek chhoot milte hi next smaller element ki jagah second next smaller element chahiye.**
