## Samasya

**t ko aise tukdon me kaatne ke tareeke gino jo p ki beginning ya ending ho.**

```text
Input   Output
aba     3
abaa
```

Word aba se tukde a, ab, aba aur ba bante hain. Log abaa ko a|ba|a, ab|a|a aur aba|a me kaat sakte hain, to 3 readings hain.

## Samasya samjho

- Reading cut ki jagahon ka set hai, to `a` jaisa tukda dono tarah ka ho tab bhi ek baar gina jaata hai.
- Koi tukda `p` se lamba nahi.
- Agar koi letter kabhi cover nahi ho sakta, to jawab 0 hai.

> **Note:** Do tarah ke tukde overlap karte hain, isliye unki do counts seedha nahi jod sakte.

## Hal tak pahuncho

### Example 1: do letters wala word

p = ab aur t = abb lo. Tukde a, ab aur b hain. Length 1 ki 1 reading hai. Length 2 a|b ya ab hai, to 2. Length 3 b par khatam hoti hai, to use length 2 ki 2 readings milti hain, kyunki abb aur bb tukde nahi hain. Jawab 2 hai.

**Kyun ye example?** Aakhri letter sirf akela tukda ban sakta hai, jisse dikhta hai ki end par allowed lengths ek chhoti range hain.

### Brute force

Har end ke liye har start try karo aur tukde ko p se compare karo. Ek hi letter wale log par ye 10^9 se bahut zyada steps hain.

### Optimal

Maano ways[b] pehle b letters ki readings ginta hai. p + # + t par Z-function har start a ke liye sabse lambi beginning z deta hai. Yahi ulti strings par har end b ke liye sabse lambi ending y deta hai. Tukda [a, b) tab allowed hai jab a ≥ b - y ho, ya a + z ≥ b ho. Window a ≥ b - y ke saare starts prefix sums se jodo. Window ke baayein wale starts me se sirf wo jodo jo abhi b tak pahunchte hain: wo Fenwick tree me rehte hain aur pahunch khatam hote hi nikal jaate hain.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pet-chip-log-cut-ways-run]]

Time complexity O((|p| + |t|) log |t|) hai aur extra space O(|p| + |t|) hai.

Aam galti: beginning wali count aur ending wali count jod dena, jisse shared tukde do baar gine jaate hain.

**Do ranges ke "or" me ek range poori lo aur doosri ka sirf bacha hua hissa.**
