## Samasya

**Har k ke liye batao ki pehle k letters ki zyada se zyada kitni copies bina letter share kiye string me aati hain.**

```text
Input    Output
ababaa   4 2 1 1 1 1
```

`ababaa` me letter `a` se 4 copies aur `ab` se 2 milti hain. Pattern `aba` do jagah hai par dono overlap karte hain, to jawab 1 hai.

## Samasya samjho

- `s` log hai, aur length `k` ka pattern uska apna shuruaati hissa hai.
- Copies ek dusre ko chhoo sakti hain, par koi letter share nahi kar sakti.
- Saare `n` jawab chahiye, isliye har `k` ke liye poori string par ek pass bahut slow hai.

> **Note:** Saari copies ki length same hai, isliye har baar sabse left wali free copy lena best hai: wo sabse pehle khatam hoti hai aur sabse zyada jagah chhodti hai.

## Hal tak pahuncho

### Example 1: overlapping copies wala log

`aaaaa` aur k = 2 lo. Pattern positions 0, 1, 2 aur 3 par shuru hota hai. Position 0 mark karo, position 2 par jump karke mark karo, phir 4 par jao, jahan koi copy shuru nahi hoti. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki copies ki ginti pattern ke aane ki jagahon ki ginti nahi hai.

### Brute force

Har k ke liye pattern ko har position par milao aur copies chuno. Ye n positions par n rounds hain, karib 10^10 steps.

### Optimal

Z-array har position ke liye batata hai ki wo shuru se kitna match karti hai, to length k ki copy wahan shuru hoti hai jahan z kam se kam k ho. k badhne par positions sirf bahar hoti hain, wapas nahi aati. Agli zinda position ka disjoint-set pointer rakho. Har k ke liye 0 se shuru karo, gino, aur kam se kam k aage wali agli zinda position par jump karo. Zyada se zyada n / k jumps hote hain, aur n / 1 + n / 2 + ... karib n log n hai.

## Code likho

Input padho, `separateCopies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parking-log-separate-morning-c-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: overlapping matches ko ginna, ya har k ke liye saari positions par chalna.

**Jab length k ke jawab ko sirf n / k jumps chahiye, to saari lengths milakar sasti hoti hain.**
