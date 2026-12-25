## Samasya

**Shuru ki wo sabse kam taakat batao jo sabse achhe order me pathar `l..r` sab tod de.**

```text
Input        Output
5 3          14
2 1 9 4 30   2
1 5          5
1 4
3 4
```

Test 1 me 30 se pehle ke patharon ka sum 16 hai. Isliye 30 ko 14 ki shuruaat chahiye, aur yahi sabse badi zaroorat hai.

## Samasya samjho

- Sabse achha order naram se sakht hai: naram pathar kabhi nuksaan nahi karta.
- Pathar `x` ko kam se kam `x` minus test ke naram patharon ka sum chahiye.
- Jawab in zarooraton me sabse badi hai.

> **Note:** Sums 5 · 10^10 tak jaate hain, isliye 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: do jagah atakna

Pathar 6, 7, 1, 20 lo. Groups {1}, {6, 7} aur {20} hain. Bounds 1, phir 6 - 1 = 5, phir 20 - 14 = 6 hain. Jawab 6 hai: taakat 6 se 7, 13, 20 aur 40 hoti hai.

**Kyun ye example?** Pathar 7 kabhi problem nahi hai. 6 todne ke baad taakat kam se kam 12 hoti hai.

### Brute force

Har test ke pathar sort karo. Ye 50000 patharon ke 25000 sorts tak hai, bahut slow.

### Optimal

Patharon ko highest bit se group karo. Agar machine group ka sabse naram pathar `x` tod sakti hai, to uske baad taakat kam se kam `2x` hai, jo is group ke har pathar se zyada hai. Isliye har group se ek hi bound aata hai: range me uska sabse naram pathar minus range ke saare neeche ke groups ka sum. Saare tests ke liye ek baar me ek group lo: group ke patharon ki list, prefix sums, aur minimum ke liye sparse table. Sirf 20 groups hain.

## Code likho

Input padho, `leastStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rock-crusher-least-start-run]]

Time complexity O(n log n + (n + q) log V), V is the largest hardness hai aur extra space O(n log n + q) hai.

Aam galti: sirf sabse sakht pathar check karna. Machine usse kaafi pehle atak sakti hai.

**Jab har rukawat par value kam se kam double hoti hai, to sirf karib log V rukawatein check karni hoti hain.**
