## Samasya

**Kaunsa macro khane ka daam deta hai aur kisi bhi badi expression ke andar sahi rehta hai?**

```text
Input   Output
2 3 2   10 18 30 982 44 22
```

`a` 2 aur `b` 3 ho to program 2, 5 aur 3 rotis ke bill maangta hai aur phir unke upar apna ghatana aur guna karta hai.

## Samasya samjho

- `r` poori expression ho sakti hai, jaise `a + b`.
- Macro ke aage ya peeche kuch ho sakta hai, jaise `1000 -` ya `* k`.

> **Note:** preprocessor compiler se pehle chalta hai aur operations ka order nahi jaanta.

## Hal tak pahuncho

### Example 1: do roti aur teen aur

Macro galat tarah `r * 4 + 10` likho aur 1 aur 2 ke liye `a + b` do. Text ban jaata hai `1 + 2 * 4 + 10`, yaani 19. 3 rotis ka sahi bill 22 hai, kyunki 1 ko 4 se guna hua hi nahi.

**Kyun ye example?** brackets ki ek jodi na ho to paise chupchaap badal jaate hain, aur compiler koi error nahi deta.

### Brute force

Bare macro rakho aur har use par extra brackets likho, jaise `BILL((a + b))` aur `1000 - (BILL(a))`. Ye tabhi tak chalta hai jab tak har likhne wala yaad rakhe.

### Optimal

Body aisi likho jo khud safe ho. `(r)` chipke hue argument ko guna hone se pehle ek saath rakhta hai. Bahar wali jodi poore daam ko ek saath rakhti hai, taaki aas paas ki cheez baad mein lage. Result `((r) * 4 + 10)` hai.

## Code likho

Ek `BILL` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: sirf `r` ko bracket karna: tab `1000 - BILL(a)` ban jaata hai `1000 - (a) * 4 + 10`.

**Har parameter ko bracket karo, aur poori body ko bhi.**
