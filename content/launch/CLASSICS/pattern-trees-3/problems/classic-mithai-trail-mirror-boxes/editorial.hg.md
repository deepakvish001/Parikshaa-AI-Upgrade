## Samasya

**Dabba 1 se end dabbe tak ki wo trails gino jinke labels ko palindrome me badla ja sake.**

```text
Input           Output
7               3
2 3 1 3 2 1 5
1 1 2 2 3 3
```

233, 232 aur 211 me sirf ek digit odd baar aata hai. 215 me teeno odd hain, to 3 trails ginti hain.

## Samasya samjho

- `up[i]` dabba `i` se theek pehle wala dabba hai, isse poora tree pata chalta hai.
- Sirf wahi trails ginti hain jo aise dabbe tak jaayein jiske baad kuch nahi.
- Digits ka kram matter nahi karta, sirf ye ki har ek kitni baar aaya.

> **Note:** Palindrome me digits dono taraf se jodi banate hain. Sirf beech wali jagah par bina jodi ka digit aa sakta hai.

## Hal tak pahuncho

### Example 1: switches flip karna

Labels 6, 4, 6, 4 padho. 6 ke baad odd set {6} hai. 4 ke baad {4, 6}. Agle 6 ke baad {4}. Aakhri 4 ke baad khaali. To ye mirror trail hai, jaise 4664.

**Kyun ye example?** Odd digits ka set badhta aur ghatta hai, aur asli ginti ki zarurat kabhi nahi padti.

### Brute force

Har end dabbe se dabba 1 tak wapas chalo aur digits gino. 50000 dabbon ki line aur uske neeche 50000 end dabbe hon to karib 2.5 billion steps.

### Optimal

10 bits wala ek number rakho, har digit ke liye ek bit. Dabbe me aate hi uske label ka bit xor se flip karo. Us dabbe se jaane wali har trail ka yahan tak ka mask same hai, to use ek baar nikaalo aur aage ke dabbon ko de do. End dabbe par `mask & (mask - 1) == 0` batata hai ki zyada se zyada ek bit on hai. Apna stack rakho, kyunki tree ek lambi line ho sakta hai.

## Code likho

Input padho, `mirrorTrails` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mithai-trail-mirror-bo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: theek ek odd digit maangna. Even length wali trail me ek bhi odd nahi hona chahiye.

**Jab sirf odd ya even matter kare, to ginne ke bajay bit flip karo.**
