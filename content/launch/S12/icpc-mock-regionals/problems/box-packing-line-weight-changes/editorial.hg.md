## Samasya

**Part weights badalte hue greedy packer ke box counts aur box ki shuruaat batao.**

```text
Input       Output
5 5 5       3 5 4 -1
3 2 4 1 2
2 1 5
3 1 3
1 2 3
2 1 5
3 2 5
```

Pehla run (3,2), (4,1) aur (2) bharta hai. Part 2 ka weight 3 hone se wo part 1 ke saath nahi aata, to aage ke saare box khisak sakte hain.

## Samasya samjho

- Run hamesha khali haath shuru hota hai.
- Arm band box par kabhi wapas nahi jata.
- Ek hi part ek run me box 1 me ho sakta hai aur doosre me box ke beech me.

> **Note:** Left se right sirf khule box ka weight jata hai, 0 se `C` tak ka number, jahan 0 matlab koi box nahi.

## Hal tak pahuncho

### Example 1: do aadhe hisse jodna

`C = 5` aur hisse (3) aur (2, 4) lo. Doosre hisse me khali haath aao to boxes (2), (4). Weight 3 ke saath aao to 2 purane box me jata hai, to ek hi naya box khulta hai. Pehla hissa 3 par khatam hota hai, to poora segment khali se 1 + 1 = 2 boxes leta hai.

**Kyun ye example?** Dikhta hai ki do hisson ke box counts seedhe jod nahi sakte.

### Brute force

Har query par part-part pack karo. 50000 parts aur 30000 queries par karib 1.5 billion steps.

### Optimal

Segment aane wale weight par kaam karta hai: kuch boxes kholta hai aur kuch weight chhodta hai. Saare `C + 1` inputs ke liye dono rakho. Segment apna left child phir right child hai, to left ka output right table me daal kar jodo. Badlav ek path `O(C log n)` me banata hai. Kind 2 me ek weight ko range ke nodes se left se right le jao. Kind 3 me suffix ke nodes par chalo jab tak ginti `k` tak pahunchne wali ho, phir us node se leaf tak utro.

## Code likho

Input padho, `runPacker` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:box-packing-line-weight-change-run]]

Time complexity O(n · C + q · (C · log n)) hai aur extra space O(n · C) hai.

Aam galti: range ke nodes galat kram me lagana. Composition commutative nahi hai.

**Jab greedy ki state bahut chhoti ho, segment us state ka function ban sakta hai.**
