## Samasya

**Har word mein kitne capitals, small letters, digits aur baaki signs hain?**

```text
Input            Output
1                2 9 1 2
Happy-Diwali2!
```

`Happy-Diwali2!` mein 14 characters hain: 2 capitals, 9 small letters, 1 digit aur 2 signs, jo jod kar 14 hote hain.

## Samasya samjho

- `scanf` with `%s` space ya new line par rukta hai, isliye ek call ek word padhta hai aur `'\0'` jod deta hai.
- Function ko chaar numbers wapas dene hain, isliye use chaar pointers milte hain aur wo unke through likhta hai.
- Ek word ke chaaron numbers ka jod hamesha uski length hota hai.

> **Note:** variables naye nahi hain; caller har word ke liye wahi chaar use karta hai.

## Hal tak pahuncho

### Example 1: doosra word purani ginti ke saath

Maano counts mein pichhle word ke 1, 3, 0, 0 abhi bhi hain. Function pehle chaaron mein 0 likhta hai. Phir wo `R` padhta hai, capital, to `*upper` 1 hua. `7` padhta hai, digit, to `*digit` 1 hua. `?` padhta hai jo teeno test mein fail hai, to `*other` 1 hua. Line banti hai `1 0 1 1`.

**Kyun ye example?** pehla step na hota to line `2 3 1 1` hoti.

### Brute force

Word par chaar baar chalo, har kism ke liye ek baar, aur matching characters gino. Numbers sahi aate hain par har character bina fayde chaar baar padha jaata hai.

### Optimal

Ek walk kaafi hai, kyunki har character theek ek kism ka hota hai. Chaaron values 0 karo. `'\0'` tak har character ke liye `if` aur `else if` ki chain mein test poochho, aur matching value ko `(*name)++` se ek badhao. Brackets zaroori hain: `*name++` pointer ko aage khiska deta. `ctype.h` call se pehle character ko `unsigned char` mein cast karo.

## Code likho

Input padho, `count_banner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: library tests ki jagah ranges ko `>` aur `<` se likhna, jisse `A`, `Z`, `0` aur `9` chhoot jaate hain.

**Counters ko wahin reset karo jahan ginti shuru hoti hai, kahin aur nahi.**
