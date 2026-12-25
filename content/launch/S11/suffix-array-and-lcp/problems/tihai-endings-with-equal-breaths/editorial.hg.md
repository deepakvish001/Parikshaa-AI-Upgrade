## Samasya

**Start aur length ke wo jode gino jahan ek hi line teen baar aaye, copies ke beech `g` beats ke saath.**

```text
Input         Output
1             2
ntaktaktakm
```

`g = 1` ke saath sirf jagah 2 se `ta` aur jagah 3 se `ak` teen baar dohraate hain.

## Samasya samjho

- Length `L` wali line ki copies `L + g` ki doori par shuru hoti hain.
- Dono saanson ke andar ke beats kuch bhi ho sakte hain.
- Wahi letters doosre start par ho to wo alag triple hai.

> **Note:** Ek hi letter baar baar ho to jawab bada hota hai, karib ek billion, to 64-bit total surakshit hai.

## Hal tak pahuncho

### Example 1: ek chhoti line

`g = 0` aur `sasasa` lo. Length 2 ke liye copies 2 ki doori par shuru hoti hain, aur `sa` `sa` `sa` pehli jagah se fit hota hai. Doosri jagah se jagah nahi bachti. Length 1 par kuch bhi teen baar lagataar nahi aata. Jawab 1 hai.

**Kyun ye example?** Lambi line ke checkpoints kam hote hain, aur speed yahin se aati hai.

### Brute force

Har length aur har start try karo aur teen copies compare karo. Ye kam se kam quadratic hai, 80000 beats ke liye bahut slow.

### Optimal

Length `L` tay karo aur `d = L + g` lo. Jagah 0, `L`, 2`L` aur aage mark karo. Length `L` wali pehli copy me theek ek mark `c` hota hai, to triple wahin gino. Tab teeno copies me `c`, `c + d` aur `c + 2d` same offset par hote hain. In teeno jagahon se aage kitne beats milte hain, aur in par khatam hote hue peeche kitne, ye nikaalo. Har ek do LCP queries me se chhoti wali hai, ek `s` par aur ek ulte `s` par. Start `i` valid hai agar wo `c - L` ke baad ho, `c` tak ho, peeche ke match ke andar ho, aur aage ka match `i + L - 1` tak pahunche. Ye ek interval hai. Saari lengths ke marks milakar karib `n / 1 + n / 2 + ...` hain, yaani `O(n log n)`.

## Code likho

Input padho, `countThrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tihai-endings-with-equal-breat-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: start ko `c - L` tak jaane dena. Wo start pichhle mark ka hai aur do baar gina jaata hai.

**Har block par ek mark quadratic ginti ko harmonic sum bana deta hai.**
