## Samasya

**Wo patterns gino jinke liye ek cut dono labs ko barabar whole jagah deta hai, dono ko kam se kam ek.**

```text
Input      Output
8          5
caabcaba
```

Cut `caab|caba` saare repeat hone wale patterns ke liye chalta hai: `a` ki 2 aur 2 whole jagah, aur `b`, `c`, `ab`, `ca` ki 1 aur 1. To jawab 5 hai.

## Samasya samjho

- Tooti hui jagah kisi ke liye nahi gini jaati, to dono gintiyon ka sum saari jagahon ke barabar hona zaroori nahi.
- Dono taraf zero hona fair nahi hai.
- Har pattern apna cut chun sakta hai.

> **Note:** Jagah overlap kar sakti hain, to ek achha cut ek saath kai jagah tod sakta hai.

## Hal tak pahuncho

### Example 1: ek type ke teen beads

`aaa` lo. `a` ke liye left ginti minus right ginti pehle cut ke baad -1 hai aur doosre ke baad +1. Beech wala bead ek hi step me right piece chhodta hai aur left me aata hai, to 0 chhoot jaata hai. `aa` ke ends 2 aur 3 hain, sirf 1 door, par uski length 2 hai: dono jagah overlap karti hain. Jawab 0 hai.

**Kyun ye example?** Isme dono wajah dikhti hain ki pattern fair kyon nahi hota.

### Brute force

Har substring ke liye har cut try karo. Billions substrings ke saath ye kabhi khatam nahi hoga.

### Optimal

Cut ko right le jao. Gintiyon ka difference kabhi nahi ghatta, aur ek bead use zyada se zyada 2 badhata hai. Wo 0 ko tabhi chhodta hai jab yahi bead ek jagah khatam kare aur doosri shuru kare. Ends ko bahar se jodo, dooriyan `d1 > d2 > ...`. Tab length `l` theek tab fair hai jab `l ≤ d1` ho aur `l` kisi andar wale pair ka `d + 1` na ho. Ek automaton state lengths ki poori range ke ends rakhti hai. To ends ko small-to-large se aise structure me jama karo jo k-th element de, aur do binary search se dekho ki kitni andar wali dooriyan range me aati hain.

## Code likho

Input padho, `fairPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-cut-for-two-labs-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: hamesha beech wali jagah ke paas kaatna. Aath barabar beads me `aaaa` ke liye akela achha cut teen jagah todta hai.

**Jab do gintiyan ulti disha me chalti hain, to us ek step ko dekho jo balance ke upar se kood sakta hai.**
