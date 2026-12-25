## Samasya

**Sabse kam vaults nikaalo jinhe kholne se crew `G` chests bahar la sake, aur aise sets ki ginti.**

```text
Input   Output
3 3 4   2 2
3 2 2
2 111
1 011
1 100
```

Vaults 1 aur 2 se 4 chests milte hain, aur vaults 1 aur 3 se bhi. Vaults 2 aur 3 se sirf 3, aur ek vault se zyada se zyada 2. To 2 vaults, 2 tareekon se.

## Samasya samjho

- Ek explorer zyada se zyada `h_i` chests leta hai, aur har vault se zyada se zyada ek.
- Sirf khule vaults ki ginti maayne rakhti hai, ye nahi ki unme kitne chests hain.
- Zyada vaults kholne se kabhi nuksaan nahi hota, par koi vault bekaar ho sakta hai.

> **Note:** Vaults kam hain aur explorers bahut, isliye vaults ke sets ke baare me socho.

## Hal tak pahuncho

### Example 1: crew kahan atakti hai

Vault 1 me 1 chest hai, vault 2 me 9. Teen explorers sirf script 1 padhte hain, ek sirf script 2. Vault 1 kul 1 chest ke baad khaali ho jaata hai, aur vault 2 ka sirf ek reader hai. To wo 2 le jaate hain, jabki 10 chests aur 4 kaam ke explorers hain.

**Kyun ye example?** Limit mili-juli hai: ek vault par chests, doosre par haath.

### Brute force

Vaults ke 65536 sets me se har ek ke liye flow chalao, 40000 explorers wale network par. Bahut slow.

### Optimal

Minimum cut se, khule set `U` ka best total `U` ke andar ke saare `X` par is value ka minimum hai: `X` ko chhod kar `U` ke chests, plus `use(X)`, yaani `min(h_i, scripts of X he reads)` ka sum. Explorer `X` me apna `j`-th haath tab lagata hai jab wo `X` ki kam se kam `j` scripts padhta hai. Har `j` ke liye vaults par ek ke baad ek chalo. Har set ke liye rakho ki kitne explorers ke ab tak 0, 1 ya 2 matches hain. `X` ka vault apne readers ke matches ek badhata hai, bahar wala vault nahi. Isse saare sets ka `use` milta hai. Phir saare subsets par `use(X)` minus `X` ke chests ka minimum lo, aur `U` ke chests jodo.

## Code likho

Input padho, `fewestVaults` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-vaults-for-the-crew-run]]

Time complexity O(n·K + K · 2^K) hai aur extra space O(2^K) hai.

Aam galti: sirf saare chests aur saare haathon me se chhota lena.

**Jab ek side chhoti ho, to us side ke saare cuts try karo.**
