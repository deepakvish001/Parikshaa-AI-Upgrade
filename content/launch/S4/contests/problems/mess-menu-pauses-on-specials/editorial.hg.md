## Samasya

**Din l se r tak wo din gino jin par dish x banti hai.**

```text
Input    Output
3 4 4    3
1 10 1   1
5 9 3    0
4 4 2    2
2 7 2
```

3 dishes aur har 4-we din feast ho to pehle das din 1 2 3 F 1 2 3 F 1 2 hain. Chaaron sawaal is line se padhe ja sakte hain: 3, 1, 0 aur 2.

## Samasya samjho

- Feast day par koi dish nahi banti aur menu aage nahi badhta.
- Isliye menu wale din kram se 1, 2, ..., m, 1, 2, ... bina toote chalte hain.
- Numbers 10^18 tak jaate hain, to dinon par loop chalana namumkin hai.

> **Note:** Calendar se feast days hata do, to seedhi dohrane wali list bachti hai.

## Hal tak pahuncho

### Example 1: feast hata kar

m = 2, s = 3 aur din 1 se 7 lo. Din 3 aur 6 feast hain, to menu din 1, 2, 4, 5 aur 7 hain. Unpar 1, 2, 1, 2, 1 banta hai. Dish 1 teen baar aur dish 2 do baar.

**Kyun ye example?** Isme din 4 par dish 1 banti hai, dish 2 nahi: menu ruka tha.

### Brute force

Din ek ek karke chalo aur jiski baari hai wo dish yaad rakho. r = 10^18 wale sawaal me 10^18 steps lagenge.

### Optimal

Pehle din 1 se din d tak gino. Feast days d // s hain, to menu din g = d - d // s. g menu dinon me dish x jagah x, x + m, x + 2m, ... par g tak aati hai, yaani (g + m - x) // m jagah. l se r ka jawab r ki ginti minus l - 1 ki ginti hai. Har sawaal me bas kuch operations lagte hain.

## Code likho

Input padho, `dishDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-menu-pauses-on-specials-run]]

Time complexity O(1) per question hai aur extra space O(1) hai.

Aam galti: l se r ke andar ke menu dinon ko m se bhaag dena, jisme din l par cycle kahan hai ye chhoot jaata hai.

**Range par ginti chahiye to shuru se do baar gino aur ghatao.**
