## Samasya

**Line s ko add, remove aur paas ke jars swap karke sabse kam kharche me line t banao.**

```text
Input   Output
abcd    3
bacd
5 5 3
```

abcd aur bacd me farak sirf pehle do jars ka hai, to 3 rupaye ka ek swap kaafi hai.

## Samasya samjho

- Galat letter ko badal nahi sakte: use hatakar sahi jodna padta hai, ya swap se jagah par laana padta hai.
- Swap kiya hua jodaa final hai.
- Teeno kharche bahut alag ho sakte hain.

> **Note:** State: s aur t ke kitne jars ho gaye. Transition: end par hatao, jodo, rakho ya swap karo. Base case: ek taraf khaali ho to sirf add ya remove.

## Hal tak pahuncho

### Example 1: do jars

ab ko ba banao, p = 4, q = 5 aur w = 20. Swap 20 ka hai. a ko hatakar b ke baad jodna 5 + 4 = 9 ka hai, to jawab 9.

**Kyun ye example?** Isse dikhta hai ki swap hamesha sasta nahi hota, chahe kaam ke liye bana lage.

### Brute force

End se har choice try karke bina yaad rakhe recursion karo. Dono taraf 1000 jars par ye kabhi khatam nahi hota.

### Optimal

d[i][j] ko s ke pehle i jars se t ke pehle j jars banane ka kharcha maano. s ka aakhri jar hatana d[i−1][j] + q deta hai. t ka aakhri jar jodna d[i][j−1] + p deta hai. Aakhri letters barabar hon to d[i−1][j−1] par rakh sakte hain. Agar dono prefixes ke aakhri do letters ulte hain to swap d[i−2][j−2] + w deta hai. Teen rows kaafi hain.

## Code likho

Input padho, `shelfCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-shelf-swap-fix-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: aam edit distance ka replace step laga dena, jisse jawab chhota aa jaata hai.

**Operations badlo to transitions badlo, state wahi rehti hai.**
