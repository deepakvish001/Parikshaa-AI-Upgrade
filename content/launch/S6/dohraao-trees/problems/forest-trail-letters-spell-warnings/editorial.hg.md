## Samasya

**List ka koi word likhne wali neeche jaati walks gino.**

```text
Input     Output
5 3       4
1 2 2 1
aggf
ag
g
ag
```

Word `ag` hut 1 se huts 3 aur 4 tak padha jaata hai. Word `g` un huts tak ke aakhri raaste par padha jaata hai.

## Samasya samjho

- Walk sirf gate se door jaati hai.
- Har walk start aur end hut ka ek pair hai.
- Dobara aaye words ek hi word hain.

> **Note:** Letter raaste ka hota hai, to hut 1 ka koi letter nahi.

## Hal tak pahuncho

### Example 1: do words wali chhoti line

Hut 1 se hut 4 tak ek line me raaste `c`, `a`, `t` lo, words `at` aur `cat`. Hut 4 se upar chadho: `t`, phir `a` se `at` milta hai, phir `c` se `cat`. Hut 4 par do walks khatam hoti hain aur koi aur hut match nahi karti, to jawab 2 hai.

**Kyun ye example?** Ek hi chadhai me same hut par khatam hone wale do words milte hain.

### Brute force

Har word har hut par try karo. Hazaron words aur 100000 huts par ye billion tak checks hain.

### Optimal

Har walk uski end hut se upar chadh kar milti hai. Letters ulte order me aate hain, to ulte words ka trie banao aur jahan word khatam ho us node ko mark karo. Jab tak trie me agla letter hai chadho aur har marked node par 1 jodo. Chadhai zyada se zyada 20 steps ki hai.

## Code likho

Input padho, `countWarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forest-trail-letters-spell-war-run]]

Time complexity O(n · 20 + total length) hai aur extra space O(26 · total length) hai.

Aam galti: pehle mile word par ruk jaana, jisse lambe words chhoot jaate hain.

**Jab paths sirf neeche jaate hain, to unhe neeche se padho aur words ulte karo.**
