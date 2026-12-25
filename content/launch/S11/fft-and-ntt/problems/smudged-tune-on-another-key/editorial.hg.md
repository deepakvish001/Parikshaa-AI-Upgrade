## Samasya

**Wo har start nikalo jahan dhun me ek common number jodne par saare padhne layak notes mil jaayein.**

```text
Input            Output
7 3              2
5 7 9 6 8 10 3   1 4
1 3 5
```

Dhun 1 3 5, notes 5 7 9 par `d = 4` se aur 6 8 10 par `d = 5` se baithti hai. Baaki teen starts par differences barabar nahi hain.

## Samasya samjho

- Kisi bhi array me `0` ka matlab note padhi nahi ja sakti, to wo jagah chhod di jaati hai.
- `d` har start par alag ho sakta hai, aur negative bhi.
- Jawab starts ki list hai, 1 se gine hue.

> **Note:** Agar kisi start par koi jagah aisi nahi jahan dono notes padhne layak hon, to dhun wahan fit hai.

## Hal tak pahuncho

### Example 1: gaane ke andar ek dhabba

Gaana 9 0 11 aur dhun 2 3 4 lo. Beech wali jagah chhod do. Differences 9 − 2 = 7 aur 11 − 4 = 7 hain. To k = 2, jod 14 aur squares ka jod 98 hai. Kyunki 2 · 98 = 14², dhun fit hai.

**Kyun ye example?** Isse dikhta hai ki dhabbe wali jagah ko sums ke saath k se bhi bahar rakhna padta hai.

### Brute force

Har start par dhun ko note dar note milao. Khali ya baar baar wali dhun aur gaane par ye lagbhag 2.5 billion steps ban jaata hai.

### Optimal

`d` pata nahi hai, isliye sirf ye jaancho ki differences barabar hain. k numbers ke liye k · (squares ka jod), jod ke square se kabhi chhota nahi hota, aur dono barabar tabhi hote hain jab saare numbers same hon. Gaane aur dhun ke liye padhne layak jagahon ki 0/1 array, notes aur unke squares banao. Dhun wali arrays ulti karo. Tab padhne layak jagahon par k, `song − tune` ka jod aur `(song − tune)²` ka jod inhi arrays ke products hain, kul chhe convolutions. Har akela product modulus se chhota rehta hai, isliye exact hai. Aakhri check me 64-bit numbers chahiye.

## Code likho

Input padho, `tuneStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-tune-on-another-key-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: k ko sirf dhun se ginna. Tab gaane ka dhabba k me to judta hai par sums me nahi.

**Anjaan differences barabar hain ya nahi, ye jaanne ke liye k guna squares ka jod aur jod ka square milao.**
