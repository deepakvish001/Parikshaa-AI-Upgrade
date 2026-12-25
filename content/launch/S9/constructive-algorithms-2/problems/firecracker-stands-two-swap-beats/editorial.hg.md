## Samasya

**Alag alag swaps wali sabse kam taalon me rockets ko sort karo.**

```text
Input   Output
3       2
2 3 1   1
        2 3
        1
        1 2
```

Teen stand ek loop banate hain. Taal 1 aur 2 me ek ek swap, aur ek taal kaafi nahi.

## Samasya samjho

- Ek taal ke jodon me koi stand common nahi.
- Ek akeli taal sirf swapped jodon wali arrangement sort kar sakti hai.
- To jawab 0, 1 ya 2 hai.

> **Note:** Ek taal tabhi kaafi hai jab har loop ki lambai 1 ya 2 ho.

## Hal tak pahuncho

### Example 1: chaar ka loop

Stands 1,2,3,4 par rockets 2,3,4,1 hain, to loop 1→2→3→4. Taal 1 loop ki jagah 1 aur 3 (stands 2 aur 4) badalti hai: line `2 1 4 3`. Taal 2 stands 1,2 aur 3,4 badalti hai: sab ghar par.

**Kyun ye example?** Ye dono mirror aise loop par dikhata hai jahan taal 1 sach me kuch hilati hai.

### Brute force

Alag swaps ke har set ko aazmao, phir sets ke har jode ko. 10 stand ke aage sets bahut zyada ho jaate hain.

### Optimal

p ko loops me todo aur har ek ko c0, c1, ..., cL−1 likho, jahan c_j wala rocket c_{j+1} par jaana hai. Taal 1 me c_j aur c_{−j} badlo. Taal 2 me c_j aur c_{1−j}, index modulo L. Rocket c_j se c_{−j} aur phir c_{1+j} jaata hai, jo uska ghar hai. Loops alag hain, to sab unhi do taalon me ho jaate hain. Jis taal me swap na ho use hata do.

## Code likho

Input padho, `swapBeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:firecracker-stands-two-swap-be-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek baar me ek rocket theek karna. Lambe loops me bahut taal lagti hain.

**Har rotation do mirror hai.**
