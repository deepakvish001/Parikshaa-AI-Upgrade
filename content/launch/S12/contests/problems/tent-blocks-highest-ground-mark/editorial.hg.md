## Samasya

**Har sawaal me wo sabse ooncha nishaan dhoondho jis par stretch me w chaude k tents ab bhi aa jaayein.**

```text
Input         Output
6 2 4         7
5 6 2 7 7 1   5
1 6 1         2
1 6 2         -1
2 6 2
2 3 2
```

Pehle sawaal me height 7 wale do spots ek tent le lete hain, to jawab 7 hai.

## Samasya samjho

- `w` tay hai, sirf `l`, `r`, `k` badalte hain.
- Tents overlap nahi karte, par chipak sakte hain ya gap chhod sakte hain.
- Nishaan kisi bhi tent ke neeche ka sabse neecha spot hai.

> **Note:** Nishaan badhane se achhe spots sirf ghatte hain, to tents kabhi nahi badhte. Isi se binary search hota hai.

## Hal tak pahuncho

### Example 1: do runs

`w = 2` aur heights 3 3 3 1 3 3 lo. Nishaan 3 par 3 aur 2 spots ke runs hain, to 1 + 1 = 2 tents. Nishaan 1 par 6 ka ek run hai, to 3 tents.

**Kyun ye example?** 3 ka run sirf ek tent leta hai, aur bacha spot doosre run ke kaam nahi aata.

### Brute force

Har sawaal me nishaan try karke stretch par chalo. 30000 lambai ke 10000 sawaalon me ye arabon steps hain.

### Optimal

Tay nishaan par tents har run ki lambai ko `w` se bhaag (neeche round) ka jod hain. Do hisse jud jaate hain agar har ek apna aage ka run, peeche ka run aur andar wale runs ke tents rakhe: naya run sirf left ka peeche aur right ka aage hai, aur wo tabhi gina jaata hai jab koi hissa poora achha na ho. Persistent tree me spots ko sabse oonche se neeche daalo, har alag height ke baad ek version. Sawaal apni stretch ke O(log n) nodes baayein se daayein jodta hai, khula run saath le kar, aur kam se kam `k` tents wala pehla version binary search se dhoondhta hai.

## Code likho

Input padho, `highestMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tent-blocks-highest-ground-mar-run]]

Time complexity O((n + q · log n) · log n) hai aur extra space O(n log n) hai.

Aam galti: beech wale run ke dono hisson ko alag-alag `w` se divide karna.

**Run summaries aur persistence milkar kisi bhi range par "kis threshold tak" ka jawab dete hain.**
