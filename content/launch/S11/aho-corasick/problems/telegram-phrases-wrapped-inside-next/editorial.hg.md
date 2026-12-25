## Samasya

**Greetings ki aisi row ki sabse badi total fee batao jisme har ek agli ke andar lipti ho.**

```text
Input     Output
4         14
a 5
bab 2
xbabx 4
ba 10
```

`xbabx` me `ba` hai, uske pehle `x` aur baad me `bx`. Dono ki fee 14 banti hai, aur koi row isse badi nahi.

## Samasya samjho

- Lipti ka matlab hai badi greeting ka ek letter dono taraf.
- Bilkul shuru ya bilkul end wali jagah se greeting nahi ginti, par kisi aur jagah se gin sakti hai.
- Total 32 bits se bada ho sakta hai.

> **Note:** B me kisi greeting ki har occurrence B ke kisi prefix ka suffix hai.

## Hal tak pahuncho

### Example 1: ek suffix jiski keemat zyada hai

`a` fee 9, `ba` fee 1 aur `xbay` fee 2 lo. `ba`, `xbay` me lipta hai, aur `a` bhi. `a`, `ba` ka sirf suffix hai, to wo `ba` me lipta nahi. Best `a`, `xbay` hai 11 ke saath, 3 nahi.

**Kyun ye example?** Kisi jagah mili sabse lambi greeting hamesha sabse ameer nahi hoti, isliye values poori failure chain se laani padti hain.

### Brute force

Length se sort karo aur har jodi par substring search karo. 40000 greetings par ye 800 million tests hain.

### Optimal

B me A ki aisi occurrence jiske dono taraf letter ho, B ke kisi proper prefix par khatam hoti hai, aur us prefix ka proper suffix hai, yaani pehle letter se shuru nahi hoti. Proper suffixes jo trie nodes hain, failure links se milte hain. Breadth-first kram me `ending[u]` rakho, yaani wo best bundle jiski aakhri greeting node u ka suffix hai, aur `inside[u]`, yaani root se u tak ke raaste me dikha sabse bada `ending[fail]`. Node u ki greeting ki value uski fee plus `inside[parent]` hai. Phir `ending[u]` isme aur `ending[fail]` me se bada hai.

## Code likho

Input padho, `bestBundle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegram-phrases-wrapped-insid-run]]

Time complexity O(L · 26), L is the total length hai aur extra space O(L · 26) hai.

Aam galti: failure chain par sirf sabse paas wali greeting lena. Uske end par baithi chhoti greeting uske andar lipti nahi hoti, to uski value zyada ho sakti hai.

**Trie node ke do source hain: word me pehle ki jagahon ke liye parent, aur yahan khatam hone wali jagahon ke liye failure link.**
