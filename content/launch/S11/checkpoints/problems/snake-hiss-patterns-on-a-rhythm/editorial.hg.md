## Samasya

**Har k ke liye wo dohraate substrings gino jinki starting dooriyan sab k se divide hoti hain.**

```text
Input    Output
abaaba   5
3        4
1 3 2    0
```

abaaba ke dohraate substrings a, b, ab, ba aur aba hain. a ke starts 1 door hain, baaki 3 door, to k = 3 chaar rakhta hai.

## Samasya samjho

- Pattern kam se kam do baar aana chahiye.
- Overlap wali appearances bhi ginti hain.
- Alag patterns gine jate hain, appearances nahi.

> **Note:** Saari dooriyan k se tabhi divide hoti hain jab ek fixed jagah se dooriyon ka gcd k se divide ho.

## Hal tak pahuncho

### Example 1: ek chhoti dohraati string

aaaa me a, aa aur aaa dohraate hain, aur a aur aa ke starts 1 door hain. aaa positions 1 aur 2 se shuru hota hai, wo bhi 1 door. To k = 1 par 3 aur k = 2 par 0.

**Kyun ye example?** Isse dikhta hai ki overlap wali jagahein gcd ko 1 tak le aati hain.

### Brute force

Har substring ko uske saare starts ke saath rakho. 50000 letters par karib ek billion substrings hain.

### Optimal

Suffix automaton me ek state ki strings same jagahon par khatam hoti hain, to unka gcd ek hai; unki ginti len minus link ki len hai. States ko lambi se chhoti process karo aur parent ko position, gcd aur count do: naye gcd me dono rakhi positions ki doori bhi aati hai. Kam se kam do baar aane wali state ko total[gcd] me jodo. k ka jawab k ke multiples par total ka sum hai.

## Code likho

Input padho, `rhythmCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snake-hiss-patterns-on-a-rhyth-run]]

Time complexity O(n log n + q · n / k) hai aur extra space O(n) hai.

Aam galti: Sirf children ke gcd jodna aur alag children ki positions ke beech ki doori bhoolna.

**Poore set ka gcd parts se banta hai, bas representatives ke beech ki ek extra doori ke saath.**
