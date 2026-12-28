## Samasya

**Sabse zyada milne wale padosi pair ko baar baar jodo, aur har join uske count ke saath aur ant ke tokens ki ginti batao.**

```text
Input         Output
1             3 13
3 3           12 9 9
5 3 40 12 9   40 256 5
2 2 40 12     77 256 4
4 3 77 12 9
```

(12, 9) count 9 se jeetta hai, phir 256, 40 se paanch baar aur 77 se chaar baar milta hai, aur 13 tokens bachte hain.

## Samasya samjho

- Word ka weight us word ke andar ki har cheez ko guna karta hai.
- Naya token agle rounds mein kisi bhi symbol ki tarah hissa leta hai.
- Ginne mein har jagah dekhte hain, jodne mein symbol ek hi baar use hota hai.

> **Note:** Joins ki ye list, isi kram mein, poora tokenizer hai. Naya text inhi joins ko dobara chala kar kaata jaata hai.

## Hal tak pahuncho

### Example 1: ek word, `7 7 7 8`, 2 baar dikha

Pair (7, 7) ki do jagah hain, isliye count 4; (7, 8) ka 2. Join se `256 7 8` banta hai. Ab (7, 8) aur (256, 7) dono ka 2 hai. Chhota pehla number 7 hai, isliye (7, 8) ban jaata hai 257 aur word `256 257`.

**Kyun ye example?** Isme ek doosre par chadhi jagah, baayein se join, aur naye token wala tie, teeno dikhte hain.

### Brute force

Har round mein har word ka har pair dobara gino. 150 rounds aur 30,000 symbols par ye kuch million steps hain, aur ek billion symbols ke asli text par kabhi khatam nahi hota.

### Optimal

Shuru mein ek baar gino aur har pair ke liye likh lo ki wo kaunse words mein hai. Pair jude to sirf un words par jao: unke purane pairs counts se nikalo, word dobara likho, naye pairs daalo. Jo pair 0 par aa jaye wo table se hat jaata hai. Sabse achha pair count, phir pehla number, phir doosra number dekh kar milta hai.

## Code likho

Input padho, `learn_joins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S + k·P + changed words) hai aur extra space O(S) hai.

Aam galti: Tie ka faisla dictionary ke kram par chhod dena. Tab words ka kram badalte hi result badal jaata hai.

**Sabse zyada milne wala pair jodo, aur sirf un words ko theek karo jin par asar pada.**
