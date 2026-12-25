## Samasya

**Wo commands batao jinhe delete karne se koi reachable switch pattern namumkin ho jaata hai.**

```text
Input     Output
4         1
3 5 6 8   4
```

Commands 1, 2 aur 3 me 3 XOR 5 XOR 6 = 0 hai, to inme se koi bhi baaki do se ban sakti hai. Command 4 apne switch par akeli hai.

## Samasya samjho

- Command tab delete ho sakti hai jab wo kuchh doosri commands ka XOR ho.
- Zero commands aur duplicates kabhi needed nahi.
- Zyada se zyada 60 commands needed ho sakti hain, kyunki switches 60 hain.

> **Note:** XOR ki bhasha me command replaceable hai jab wo kisi aise group me ho jiska total XOR zero ho.

## Hal tak pahuncho

### Example 1: chaar commands jisme ek pair ka jod dobara aata hai

1, 2, 3, 4 lo. Basis 1 aur 2 leta hai. Command 3, 1 XOR 2 hai, to wo 1 aur 2 ko replaceable mark karti hai. Command 4 basis me aati hai aur kabhi mark nahi hoti, to sirf command 4 needed hai.

**Kyun ye example?** Commands 1 aur 2 basis me pehle aayi thi phir bhi needed nahi.

### Brute force

Har command delete karke baaki ka basis dobara banao. Ye karib 40000 guna 40000 reductions hai.

### Optimal

Commands ko kram se XOR basis me daalo. Har basis vector ke saath 60-bit mask rakho ki wo kin basis commands se bana hai. Jab command zero ho jaaye, to jama masks ka XOR theek wahi basis commands hai jo use banati hain, to wo aur ye command milkar zero group banate hain. Unhe mark karo. Basis ke bahar wali command kabhi needed nahi. Basis command tabhi needed hai jab kabhi mark na ho.

## Code likho

Input padho, `neededCommands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:commands-station-cannot-do-wit-run]]

Time complexity O(n · 60) hai aur extra space O(60) hai.

Aam galti: har basis command ko needed maan lena, ya mask me sirf pivot command rakhna.

**Yaad rakho basis vector kaise bana, to dependencies batati hain kya replace ho sakta hai.**
