## Samasya

**Vazan aur jagah dono limit ke andar sabse zyada comfort wala saamaan chuno.**

```text
Input   Output
4 5 5   11
3 2 6
2 3 5
4 1 7
1 1 2
```

3 kg, 2 L aur 2 kg, 3 L wali cheezein bag theek bhar deti hain aur 11 points deti hain.

## Samasya samjho

- Har cheez ek hi hai.
- Vazan ka jod zyada se zyada `W` ho.
- Litre ka jod zyada se zyada `V` ho.

> **Note:** Cheez halki aur badi, ya bhaari aur chhoti ho sakti hai. Ek number se bag bayaan nahi hota.

## Hal tak pahuncho

### Example 1: do limit jo alag tarah rokti hain

Limit 6 aur 6 me cheezein (5, 1, 7), (1, 5, 7) aur (3, 3, 9) hain. Pehli do milkar 6 aur 6 banati hain aur 14 deti hain, jo 9 se zyada hai.

**Kyun ye example?** Koi ek ratio aisi jodi nahi dhoondta jo itni achhi fit ho.

### Brute force

Har cheez ke liye lena ya chhodna try karo. 2^100 choices hain.

### Optimal

`best[w][v]` ko `w` kilogram aur `v` litre ke andar sabse zyada comfort maano. Har cheez ke liye nayi value purani hai, ya `best[w − kg][v − litres] + comfort`. `w` aur `v` ko bade se chhote chalao, taaki padhi jaane wali value pehli cheezon ki hi rahe. Jawab `best[W][V]` hai.

## Code likho

Input padho, `bestComfort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-bag-weight-and-space-run]]

Time complexity O(n · W · V) hai aur extra space O(W · V) hai.

Aam galti: seedha upar ki taraf loop chalana, jisse ek cheez kai baar pack hoti hai.

**Do limit ka matlab do size wali table hai, bas.**
