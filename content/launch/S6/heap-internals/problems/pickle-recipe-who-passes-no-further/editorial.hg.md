## Samasya

**`k` ki branch ke un sadasyon ko gino jo kisi ko nahi sikhate, jab `n` bahut bada ho sakta hai.**

```text
Input   Output
40 2    12
```

n = 40 par sadasya 21 se 40 kisi ko nahi sikhate. 2 ki branch ki rows hain 2, 4 se 5, 8 se 11, 16 se 23 aur 32 se 40. Gine jaane wale hisse 21 se 23 aur 32 se 40 hain, yaani 12.

## Samasya samjho

- Sadasya tab kisi ko nahi sikhata jab `2i > n`, yaani `i > n / 2`.
- Branch me `k` khud bhi hai.
- `n` 10^15 tak hai, to sadasyon par ek ek karke nahi ja sakte.

> **Note:** Branch har jagah barabar gehri nahi hoti. Kuch na sikhane wale sabse neeche wali row se ek row upar hote hain.

## Hal tak pahuncho

### Example 1: aisi branch jo do rows me khatam hoti hai

n = 12 aur k = 3 lo. Sadasya 3, 6 aur 7 ko sikhata hai. 6 sirf 12 ko sikhata hai, aur 7 kisi ko nahi. Na sikhane wale 12 aur 7 hain, to jawab 2 hai.

**Kyun ye example?** Dono jawab alag rows se aate hain, isliye sirf aakhri row dekhne wala solution fail hota hai.

### Brute force

n / 2 se bade har sadasya ka number aadha karte jao jab tak wo k ya usse chhota na ho, aur k se milao. Isme lagbhag n steps lagte hain, jo 10^15 par namumkin hai.

### Optimal

Run `low..high` ke bachche run `2 low .. 2 high + 1` hain. `k..k` se shuru karo. Har row me run ko `n` par kaato aur jodo ki uske kitne numbers `n / 2` se bade hain. `low > n` par ruko. Lagbhag 50 rows hoti hain.

## Code likho

Input padho, `endMembers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pickle-recipe-who-passes-no-fu-run]]

Time complexity O(log n) hai aur extra space O(1) hai.

Aam galti: poori branch gin lena, ya sirf aakhri row. C, C++ aur Java me 64 bit numbers lo.

**Complete binary tree me poori branch har row ke do numbers se batayi ja sakti hai.**
