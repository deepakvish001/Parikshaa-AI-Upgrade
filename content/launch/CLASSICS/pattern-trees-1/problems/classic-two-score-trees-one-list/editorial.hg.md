## Samasya

**Do search trees ki saari keys ek badhti list me lautao.**

```text
Input   Output
3       2 3 5 7 8
5 2 8
2
7 3
```

Pehle stack me 5 aur 2 hain, doosre me 7 aur 3, chhoti key upar. Tops 2 aur 3 compare hote hain, 2 liya jaata hai, phir 3 aur 5, aise aage, aur milta hai 2 3 5 7 8.

## Samasya samjho

- Node 1 root hai, 0 matlab child nahi, aur arrays ka index 0 use nahi hota.
- Dono trees wala score do baar print hota hai.
- Ek tree me koi node hi na ho, ye bhi ho sakta hai.

> **Note:** Program pre-order keys se trees banata hai, tumhe sirf walk likhni hai.

## Hal tak pahuncho

### Example 1: aisa tree jiske right child ka left child hai

Pehla tree lo: 4, uska right child 9 aur 9 ke left me 6; doosre tree me sirf 5. Stacks 4 aur 5 se shuru hote hain. 4 lo, phir 9 aur 6 push karo, 6 upar. Ab 5, 6 se chhota hai, to 5 lo, phir 6, phir 9.

**Kyun ye example?** Isse dikhta hai ki node pop karne ke baad uske right child ka poora left raasta utarna zaroori hai.

### Brute force

Dono trees ki har key ek list me daalo aur sort karo. Sahi aur chhota hai, par O(n + m) extra memory leta hai aur trees ka order bekaar jaata hai.

### Optimal

Search tree ki sabse chhoti key uske left raaste ke ant me hoti hai. Wo raasta stack me rakho, to top tree ki agli key hai. Dono tops compare karo, chhota pop karke likho. Us tree ki agli key popped node ke right subtree ki sabse chhoti key hai, to us node ka left raasta push karo. Har node ek baar push aur ek baar pop, to time O(n + m), aur stack me kabhi ek raaste se zyada nahi.

## Code likho

Input padho, `mergedScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-score-trees-one-li-run]]

Time complexity O(n + m) hai aur extra space O(h1 + h2) hai.

Aam galti: pop ke baad sirf right child push karna. Tab uske left ki chhoti keys der se likhi jaati hain.

**Left raaste wala stack search tree ko sorted stream bana deta hai, aur do streams aasaani se merge hoti hain.**
