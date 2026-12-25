## Samasya

**s ke wo substrings gino jinhe teen moves se t banaya ja sake.**

```text
Input   Output
abcab   2
c
```

Doosre sample me pattern ek pair hai, jo hataaya ja sakta hai. To wo pieces gine jaate hain jo khaali ho sakte hain, aur wo 4 hain.

## Samasya samjho

- Piece akele badla jaata hai; bahar ke flags use nahi hote.
- Pairs insert karna allowed hai, to t piece se lamba ho sakta hai.
- Pieces position se gine jaate hain.

> **Note:** Teen flags ulatne se sirf pehla aur teesra swap hote hain, to koi flag kabhi odd aur even jagah ke beech nahi badalta.

## Hal tak pahuncho

### Example 1: chhoti line ka invariant nikalo

`abca` me jagahon par a, b, c, a hain. Rang a ki ek odd aur ek even jagah hai, to 0. Rang b -1 hai aur rang c +1. Line `cb` bhi yahi teen numbers deti hai, to dono lines match karti hain.

**Kyun ye example?** Isse dikhta hai ki alag parity par same letters cancel ho jaate hain.

### Brute force

t se moves try karo aur har piece check karo. Ye sirf kuch flags wali lines par chalta hai.

### Optimal

Har rang ke liye (odd jagah) minus (even jagah) lo. Koi move ise nahi badalta. Aur barabar numbers wali lines judi hui hain: odd jagahon ke andar aur even jagahon ke andar swaps karke dono taraf ke same rang paas lao aur hata do, jab tak ek tay line na bache. To t ke signature wale pieces gino. Prefix sums se l se r tak piece ka signature P(r) - P(l-1) hai, aur l even ho to negative. Har start ke liye wo prefix value rakho jo end par chahiye.

## Code likho

Input padho, `countMatching` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flag-lines-that-can-match-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: sirf rangon ki ginti compare karna, ya even start par sign ulatna bhoolna. Jawab ko 64 bits bhi chahiye.

**Pehle wo dhoondo jo koi move nahi badalta, phir check karo ki wo kaafi hai.**
