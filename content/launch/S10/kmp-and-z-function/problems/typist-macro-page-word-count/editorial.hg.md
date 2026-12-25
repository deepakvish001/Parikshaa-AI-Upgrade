## Samasya

**Aakhri macro ke text me word gino, jo likhne ke liye bahut lamba hai.**

```text
Input   Output
6       2
L a
L b
C 1 2
C 3 3
C 4 2
C 5 4
aba
```

Macro 3 `ab` hai, macro 4 `abab`, macro 5 `ababb` aur macro 6 `ababbabab`, jisme `aba` do baar aata hai.

## Samasya samjho

- Macro ek letter hai ya do pehle wale macros kram me.
- Page ki length har macro par dugni ho sakti hai, lagbhag 2^999 tak.
- Appearances overlap kar sakti hain aur do macros ke jod ko paar kar sakti hain.

> **Note:** Sirf ginti par modulo 1000000007 lagta hai; states chhote numbers hain.

## Hal tak pahuncho

### Example 1: dugna hota page

`a`, `aa`, `aaaa` aur word `aa` lo: letter me 0, `aa` me 1, aur `aaaa` me dono halves se 1 + 1 aur jod par 1, kul 3.

**Kyun ye example?** Jod aise matches jodta hai jo kisi half me akele nahi hain.

### Brute force

Page likhkar dhundna lagbhag 30 doublings ke baad namumkin hai.

### Optimal

KMP left se right padhta hai aur sirf matched length yaad rakhta hai, 0 se `m`. To macro ek function hai: state `s` me ghusne par wo state `end[s]` me nikalta hai aur `found[s]` words poore karta hai. Letter ke liye dono KMP automaton se aate hain. `C i j` ke liye `i` me `s` se ghuso, phir `j` me us state se jisme `i` ne chhoda: `end[s] = end_j[end_i[s]]`, aur counts jud jaate hain. Har macro `O(m)` leta hai, aur jawab macro `q` ka state 0 se `found` hai.

## Code likho

Input padho, `countInPage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-macro-page-word-count-run]]

Time complexity O(q·m + 26·m) hai aur extra space O(q·m) hai.

Aam galti: sirf dono hisson ke counts jodna, ya maan lena ki jod par zyada se zyada ek match hota hai.

**Text ka block automaton states par ek function hai, aur functions bina text ke compose ho sakte hain.**
