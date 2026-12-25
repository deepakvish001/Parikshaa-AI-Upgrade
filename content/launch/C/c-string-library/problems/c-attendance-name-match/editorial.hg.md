## Samasya

**Har pukare gaye naam ke liye, register ke kitne naam usse pehle, uske barabar aur uske baad aate hain?**

```text
Input   Output
3 2     1 1 1
Meena   0 0 3
Kabir
Zoya
Meena
Arun
```

`Meena` ke liye `Kabir` pehle wale letter se shuru hota hai aur `Zoya` baad wale se, isliye teeno jawab ek-ek hain.

## Samasya samjho

- Do strings tabhi same hain jab har character mile aur dono saath khatam hon.
- Order character codes se hota hai, isliye capitals pehle aate hain.

> **Note:** do arrays par `==` unke addresses compare karta hai, letters nahi.

## Hal tak pahuncho

### Example 1: chhota naam aur lamba naam

Register `Om`, `Omkar`, `om` lo aur `Om` pukaro. `strcmp("Om", "Om")` zero hai, to `same` 1 ho jaata hai. `strcmp("Omkar", "Om")` positive hai, kyunki do same letters ke baad ek string khatam ho gayi aur doosri chalti hai: `after` 1 ho jaata hai. `strcmp("om", "Om")` bhi positive hai, kyunki small `o` ka code `O` se bada hai. Jawab `0 1 2` hai.

**Kyun ye example?** isme prefix aur case ka farq dono ek saath dikhte hain.

### Brute force

Pukare gaye naam ko register ke har naam se compare karke gino. Zyada se zyada das lakh chhoti strings ke comparison hain, jo kaafi tez hai.

### Optimal

Register par ek baar chalo. `strcmp(names[i], called)` ka result `r` mein rakho. `r < 0` ho to register wala naam pehle hai, `r == 0` ho to same hai, warna baad mein. C standard sirf `r` ka sign pakka karta hai. Kuch libraries do character codes ka difference lautati hain, isliye `r == 1` jaisa check un naamon par bhi fail ho sakta hai jo saaf order mein hain.

## Code likho

Input padho, `match_name` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n * 20) hai aur extra space O(1) hai.

Aam galti: `strncmp` ko pukare gaye naam ki length dekar chalana, jisse `Omkar` bhi `Om` ke barabar gina jaata hai.

**`strcmp` ka sign padho, uski exact value kabhi nahi.**
