## Samasya

**Alag-alag dweepon ke m pair chuno jinki total chalne ki lambai sabse kam ho.**

```text
Input   Output
5 2     4
1 2
2 1
3 2
1 7
```

School 1 aur 2 ek pair hain, aur school 3 aur 4 doosra. Har pair 2 lambai ka ek pul hai, to total 4 hai.

## Samasya samjho

- `par[i]` aur `w[i]` dweep `i` se chhote dweep ki taraf wale pul ko batate hain.
- Theek `m` pair chahiye, aur koi school do baar nahi.
- Total 32 bit se bada ho sakta hai, to 64-bit integers lo.

> **Note:** Ye tay karna zaroori nahi ki kaun kiske saath hai. Sirf 2m schools ka set maayne rakhta hai.

## Hal tak pahuncho

### Example 1: ek fork jisme ek taraf do school hain

Dweep 2, dweep 1 se 10 lambai ke pul se juda hai. Dweep 3 aur 4, dweep 2 se 1 lambai ke pulon se jude hain. Ek pair ke liye dweep 3 aur 4 chuno. Lambe pul ke neeche do chune school hain, even ginti, to wo chala hi nahi jaata. Total 2 hai.

**Kyun ye example?** Isse dikhta hai ki neeche wale school aapas me pair ban jaayein to lamba pul muft hai.

### Brute force

Saari pairings aazmao. 30 dweepon par hi tareeke kisi bhi time limit se bahar hain.

### Optimal

Chuna hua set tay karo. Sabse sasti pairing me koi pul do pair use nahi karte, kyunki wo partner badal kar kam chal sakte hain. To pul ek baar tab lagta hai jab neeche chune school odd hon. Ab har dweep ke liye uske subtree me har ginti ka best cost rakho. Child ko jodte waqt ginti ka har batwara aazmao, aur child ki ginti odd ho to pul ki lambai jodo. Loops sirf subtree size tak jaate hain, to har do dweep ek hi baar milte hain: total O(n^2).

## Code likho

Input padho, `leastWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pen-friend-schools-across-the-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: pehle sabse paas wala pair lena, ya har child ke liye 2m tak loop chalana, jo bahut slow hai.

**Tree me edge ke neeche ki ginti ki parity aksar us edge ke baare me sab bata deti hai.**
