## Samasya

**Links badal kar line ko ulta karo, aur naya front return karo.**

```text
Input          Output
5              19 4 30 7 12
12 7 30 4 19   12 7 30 4 19
```

Line 12, 7, 30, 4, 19 hai. Mudne ke baad wo 19 se shuru aur 12 par khatam hoti hai. Doosri walk naye back, yaani 12, se front ki taraf padhti hai, isliye purana order dikhta hai.

## Samasya samjho

- `head` mudne se pehle front wala node hai.
- Link `0` ka matlab us taraf koi node nahi.
- Program dono taraf chalta hai, isliye har node ke dono links sahi hone chahiye.

> **Note:** Roll number apne node ke saath hi rehta hai. Sirf node ke do links badal sakte hain.

## Hal tak pahuncho

### Example 1: teen ki line

Nodes 1, 2, 3 order me khade hain. Node 1 ka previous 0 aur next 2 hai. Swap karo: previous 2, next 0. Purana next ab previous me hai, to node 2 par jao. Uske links 1 aur 3 ban jaate hain 3 aur 1. Node 3 par jao, uske links 2 aur 0 ban jaate hain 0 aur 2. Node 3 par sabse aakhir me gaye, to wahi naya front hai.

**Kyun ye example?** Teen nodes me ek pehla, ek beech ka aur ek aakhri hota hai, aur teeno sahi aane chahiye.

### Brute force

Saare nodes array me rakho aur array ke peeche se links dobara likho. Sahi aur fast hai, par n nodes ki extra memory lagti hai.

### Optimal

Mudne ke baad kisi node ko dekho. Jo bachcha peeche tha wo ab aage hai, aur jo aage tha wo peeche. To har node ko bas `prv` aur `nxt` swap karna hai. Front se shuru karo. Swap karo, is node ko yaad rakho, aur purane next node par jao, jo ab `prv` me hai. Jab current node 0 ho jaye, to yaad rakha node naya front hai. Kuch extra store nahi hota.

## Code likho

Input padho, `reverseList` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-assembly-line-about-tu-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: swap ke baad `nxt` par aage badhna. Wo link ab peeche point karta hai, to loop ek node ke baad ruk jaata hai. Doosri galti sirf `nxt` badalna aur `prv` bhool jaana hai.

**Two-way list ko reverse karna matlab har node me ek swap.**
