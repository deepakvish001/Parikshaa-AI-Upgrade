## Samasya

**Aisa tree banao jo apne departments ka maalik ho aur log share kare.**

```text
Input              Output
14                 yes
top c college      yes
open s c science   yes
open p s physics   college/science/physics
teacher asha       asha
teacher bose       10
head s asha        18
engage p asha 6    asha bose
engage p bose 8
engage c asha 4
path p
who p
load asha
hours c
people c
```

Asha ek department ki head hai aur do mein padhati hai. Sab ke paas wahi object hai, isliye uske 10 ghante har jagah pata hain.

## Samasya samjho

- Department apne children khud banata hai, isliye wo uske saath band hote hain.
- Teachers bahar se aate hain aur kai jagah ho sakte hain, doosre college mein bhi.
- Yahan ke ghante department aur teacher ki jodi ke hain; total teacher ka hai.

> **Note:** Ek class mein do rishte hain: tree mein neeche composition, logon ke saath aggregation.

## Hal tak pahuncho

### Example 1: ek chhota music school

`school` mein `drums` aur `flute` hain. Om `drums` mein 12 ghante padhata hai. `flute` mein 9 ghante mana hote hain, kyunki 21 20 se zyada hai, aur 8 theek hain. `drums` band hota hai: Om ke 8 ghante hain aur wo `flute` mein hai.

**Kyun ye example?** Isme shared limit dikhti hai, aur wo insaan jo apne department ke baad bhi rehta hai.

### Brute force

Har department ko teacher ki apni copy do. Limit dekhne ke liye saare trees mein saari copies dhoondhni padengi, aur ek chhooti to niyam toota.

### Optimal

`Teacher` apni limit khud sambhalta hai aur badlaav par haan ya na kehta hai. `Department` head, teacher ke hisaab se ghante, children aur upar wala department rakhta hai. Neeche ke sawaal baari baari children se poochhe jaate hain. `close()` pehle children ko band karta hai, phir ghante lautata hai, phir parent se nikalta hai.

```text
     +---------+ 0..* children
     v         | <#> closed with the parent
  Department --+
  open, path, close
  hours, people
     <>        <>
     | 0..1    | 0..*  (with hours here)
     | head    | teaches
     v         v
     Teacher ( name, hours in all )

  <#> composition    <> aggregation
```

## Code likho

Ek `Department` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for an engagement, O(d + e) for a question on a subtree hai aur extra space O(d + e) hai.

Aam galti: `close()` mein neeche ke departments bhool jaana, ya department ko naam se dhoondhna. Pehle se teachers un departments mein phanse rehte hain jo hain hi nahi; doosre se behen department band ho jaata hai.

**Ek object ka niyam usi object mein rakho, chahe use kitne bhi share karein.**
