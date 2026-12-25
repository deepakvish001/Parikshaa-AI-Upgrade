## Samasya

**Wo pehli moves gino jo tumhe jitati hain, aur sabse neeche wali batao.**

```text
Input         Output
6 2           2 3 2
4 1 3 5 2 7
```

`k = 2` me steps 2 aur 3 ek odd band hain aur unpar 3 aur 5 boriyan hain. Unka XOR 6 hai. Do moves use zero karti hain, aur neeche wali step 3 se 2 boriyan step 1 par le jaati hai.

## Samasya samjho

- `a[i]` step `i` ka dher hai, aur move uska hissa `k` steps neeche le jaati hai.
- `k` se neeche wale steps se boriyan kabhi nahi uthti.
- Winning move saamne wale ko haarne wali position me chhodti hai.

> **Note:** Le gayi boriyan neeche ke dher me mil jaati hain, isliye dher independent nahi hain.

## Hal tak pahuncho

### Example 1: seedhiyon par upar ek hi dher

`n = 5`, `k = 2` lo aur sirf step 4 par 6 boriyan. Step 4 band 2 me hai, to odd bands ka XOR 0 hai aur tum haarte ho: step 2 par jo bhi le jaoge, saamne wala wahi boriyan step 0 par le jaayega.

**Kyun ye example?** Isse dikhta hai ki even bands kyon nahi gine jaate: wahan se har move ka jawab hai.

### Brute force

Poora game tree search karo. Ye sirf gine-chune boriyon par chalta hai.

### Optimal

Steps ko `i // k` bands me baanto. Even bands ki boriyan nuksaan nahi karti, kyunki jo unhe odd band me laaye, uska jawab utni hi boriyan aage le jaana hai. Odd-band ke dher Nim jaise chalte hain: unka XOR `x` theek haarne wali position me zero hota hai. Odd-band step se tumhe `a[i] XOR x` chhodna hai, jo tabhi chalta hai jab wo `a[i]` se chhota ho. Even-band step se tumhe `a[i-k]` ko `a[i-k] XOR x` tak badhana hai, jo tab chalta hai jab badhat positive aur zyada se zyada `a[i]` ho.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sacks-down-godown-stairs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf odd bands se nikalne wali moves ginna, ya one-step wala odd step number niyam copy karna.

**Staircase game me sirf wo dher matter karte hain jo farsh se odd number of jumps door hain.**
