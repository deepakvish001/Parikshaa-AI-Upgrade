## Samasya

**Un beats ko gino jahan student ka code teacher jaisa nahi, aur batao ki ye saari beats ka kitna hissa hai.**

```text
Input             Output
2                 3 0.375000
8                 0 0.000000
1 0 2 0 1 1 2 0
1 0 2 1 1 0 2 3
3
5 5 5
5 5 5
```

Beats 4, 6 aur 8 alag hain, isliye 8 mein se 3 beats chooki, share 0.375.

## Samasya samjho

- Beats jagah ke hisaab se compare hoti hain, strokes ke dher ki tarah kabhi nahi.
- Khamoshi bhi baaki codes jaisa ek code hai.
- Share hamesha 0 se 1 tak hota hai, kyunki `n` har beat ko ginta hai.

> **Note:** Ek minus ye share hi classifier ki accuracy hai: labels bhi codes hain, aur guess bas sahi ya galat hota hai.

## Hal tak pahuncho

### Example 1: paanch beats

Teacher 1, 0, 7, 0, 2 aur student 1, 3, 2, 0, 2. Beats kehti hain same, alag, alag, same, same. Do chooki, aur 5 mein se 2 yaani 0.4.

**Kyun ye example?** Codes ke beech ka farq 3 aur 5 hai, isliye unhe jodne par 5 beats mein 8 chook nikalti.

### Brute force

Counter lekar beats par jao aur compare karo. Ye sahi hai aur har beat par ek step leta hai; 100,000 beats par Python ka loop hi dheema hissa hai.

### Optimal

Dono arrays ko ek step mein compare karo. Result mein har beat ka haan ya na hai, aur haan ginne par chook ki ginti milti hai. Ant mein `n` se divide karo.

## Code likho

Input padho, `beats_missed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Codes ko ghatana. Tab jawab is par tikta hai ki kis stroke ko kaunsa number mila, jabki numbers sirf naam hain.

**Naamon ke liye pucho "same ya nahi", "kitna door" kabhi nahi.**
