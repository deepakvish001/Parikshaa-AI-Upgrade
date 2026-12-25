## Samasya

**Saare pipes ko kam se kam kaam me ek karo, jahan jod ka kaam lambe pipe jitna hai.**

```text
Input     Output
4         13
5 1 1 5
```

Beech ke chhote tukdon ko ek ek karke jodne se har jod ki lambi side chhoti rehti hai.

## Samasya samjho

- Sirf padosi jud sakte hain.
- Naye pipe ki lambai dono ka jod hai.
- Jod ka kaam lambe wale ki lambai hai, jod nahi.

> **Note:** State: padosi pipes ka ek block. Transition: aakhri jod kahan baantta hai ye chuno. Base case: ek pipe par koi kaam nahi.

## Hal tak pahuncho

### Example 1: teen pipes

2, 7 aur 3 lo. Pehle 2 aur 7 jodo: 7, phir 9 aur 3: 9, total 16. Pehle 7 aur 3 jodo: 7, phir 2 aur 10: 10, total 17. To jawab 16.

**Kyun ye example?** Dono order alag jawab dete hain, yaani pehla jod chunna maayne rakhta hai.

### Brute force

Har padosi jodi ko agla jod maan kar try karo. 200 pipes par order lagbhag factorial 199 hain.

### Optimal

Aakhri jod ek baayein aur ek daayein block ko jodta hai, aur unki lambai fix jod hai. To block ka kharcha har split par baayein block, daayein block aur dono jod me se bade ka total, sabse chhota wala hai. Running totals se har jod turant milta hai. Blocks size ke kram me solve karo taaki chhote pehle se taiyaar hon. Ye lagbhag 13 lakh steps hain.

## Code likho

Input padho, `leastLabour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pipe-joining-longer-cost-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: hamesha sabse saste jodi ko pehle jodna, ya aam joining problem ki tarah dono lambai jodna.

**Padosi mil rahe hon to aakhri merge socho aur wahin se baanto.**
