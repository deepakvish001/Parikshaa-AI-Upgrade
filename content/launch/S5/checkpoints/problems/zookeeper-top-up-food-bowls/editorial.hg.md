## Samasya

**Katoron ka dher sambhalo jisme rakhna, lena aur top k me top-up ho, aur har liye gaye katore ki matra batao.**

```text
Input   Output
7       35
1 10    25
1 20    10
1 30
3 2 5
2
2
2
```

Teen katore rakhne ke baad dher neeche se upar 10, 20, 30 hai. Top-up sirf 30 aur 20 tak pahunchta hai. Phir lene par 35, 25 aur 10 milte hain.

## Samasya samjho

- Sirf upar wala katora liya ja sakta hai.
- Top-up sirf dher me pehle se pade katoron par lagta hai.
- Khaali dher se lene par `-1` likha jaata hai.

> **Note:** Kisi katore ka total karib 101 million se kam rehta hai, to normal integers kaafi hain.

## Hal tak pahuncho

### Example 1: do top-ups jo ek doosre par padte hain

5, 5, 5 rakho. Top 3 me 2 jodo, phir top 1 me 1. Neeche se upar katore 7, 7, 8 ho jaate hain. Teen baar lene par 8, 7, 7 milta hai.

**Kyun ye example?** Dono top-ups sirf ek katore par saath padte hain, to method ko unhe alag rakhna hota hai.

### Brute force

List rakho aur top k katoron me ek ek karke jodo. 50000 ke dher aur 50000 top-ups par ye billions additions hain.

### Optimal

Har katore ke saath ek number rakho jo uske aur neeche ke saare katoron par lagta hai. Top-up upar `b` jodta hai aur k-ve katore ke theek neeche `b` ghatata hai. Katora lete waqt uska number uske grams me jodo aur wahi number neeche wale ko de do.

## Code likho

Input padho, `bowlLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zookeeper-top-up-food-bowls-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: lete waqt number neeche dena bhool jaana. Tab neeche ke katoron ka khaana kho jaata hai.

**Jab sirf upar hi padha jaata ho, to badlaav ek baar rakho aur pop karte hue neeche dete jao.**
