## Samasya

**Wo alag substrings gino jo bina letter share kiye `k` baar aati hain.**

```text
Input    Output
2        4
ababab
```

ababab me har letter 3 baar, ab 3 baar aur ba 2 baar aata hai. Lambai 3 ya zyada wali kisi phrase ki do alag jagahein nahi, to jawab 4 hai.

## Samasya samjho

- `k` batata hai kitni jagahein chahiye.
- Ek phrase ki jagahein chhoo sakti hain par overlap nahi kar sakti.
- Jawab lagbhag 4.5 * 10^8 tak ho sakta hai, k = 1 ke liye.

> **Note:** Left se greedy, hamesha pichhli jagah khatam hone ke baad shuru hone wali agli jagah lena, sabse zyada jagahein deta hai.

## Hal tak pahuncho

### Example 1: dohraaya gaya joda

xxyxx aur k = 2 lo. Letter x ki chaar jagahein hain aur joda xx 1 aur 4 par hai, jo ek doosre ko nahi chhoote. Letter y ek hi jagah hai. Chalne wali phrases x aur xx hain.

**Kyun ye example?** Joda chalta hai chahe uski do jagahein door hon.

### Brute force

Har substring list karo aur greedy ginti chalao. Kul lagbhag 4.5 * 10^8 jagahein hain.

### Optimal

Suffix automaton me zyada se zyada 2n states hain, aur ek state ke saare substrings unhi positions par khatam hote hain; unki lambaiyan ek range hain. Agar koi lambai chalti hai to range ki har chhoti lambai bhi. To har state ki sabse lambi sahi lambai binary search karo. Sorted end positions children ko parent me merge karke lo, chhota set bade me. Lambai L test karne ke liye pehle end se shuru karke k - 1 baar kam se kam L baad wale pehle end par jump karo. n / k se badi lambai kabhi nahi chalti, to lambi ranges kat jaati hain, aur bade k me sirf bahut chhoti lambaiyan bachti hain.

## Code likho

Input padho, `countCalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drum-calls-heard-apart-times-run]]

Time complexity O(n * sqrt(n) * log^2 n) in the worst case, far less on most strings hai aur extra space O(n log n) hai.

Aam galti: occurrences ki ginti use karna. Usme overlap wali bhi hain.

**Substrings ko end positions se group karo, phir har group par ek monotone lambai test karo.**
