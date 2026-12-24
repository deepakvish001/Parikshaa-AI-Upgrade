## Samasya

**Theek L din ki jobs chuno, beech me kam se kam g khali din, taaki profit sabse bada ho.**

```text
Input         Output
6 2 1 3       22
5 6 1 2 9 8
```

Din 1-2 se 5 + 6 - 3 = 8 aur din 5-6 se 9 + 8 - 3 = 14 milte hain. Din 3 aur 4 khali rehte hain, jo zaroori 1 se zyada hai.

## Samasya samjho

- Job theek `L` lagataar dino ki hoti hai.
- Har job par machine le jaane ka `c` ek baar lagta hai.
- Do jobs ke beech kam se kam `g` khali din.

> **Note:** Koi job na lena allowed hai, to jawab negative nahi hota.

## Hal tak pahuncho

### Example 1: ek lalchane wali job jo do achhi jobs rokti hai

earn 4, 4, 5, 4, 4 aur L 2, g 1, c 0 lo. Din 2-3 ki job 9 deti hai par uske baad din 5 se jagah chhoti hai. Din 1-2 aur 4-5 ki jobs 8 + 8 = 16 deti hain.

**Kyun ye example?** Sabse achhi akeli job best plan ka hissa nahi.

### Brute force

Har din ya job shuru karo ya ruko, sab try karo. Ye n me exponential hai.

### Optimal

`best[i]` pehle `i` dino ka profit maano. Din `i` ya to khali hai, `best[i-1]`, ya kisi job ka ant. Wo job aakhri `L` values minus `c` kamati hai, aur pehle ki jobs din `i - L - g` tak khatam honi chahiye. Prefix sums job ki value ek subtraction me dete hain.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:harvester-rentals-with-idle-da-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: gap bhool jaana, ya ye bhool jaana ki job poori chhodi bhi ja sakti hai.

**Jab chuna hua block aaram bhi maange, to block aur aaram dono ke peeche dekho.**
