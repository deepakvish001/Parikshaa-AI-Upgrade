## Samasya

**Haath me bacha video, abhi naapi hui speed aur taiyaar qualities dekh kar har piece ki quality chuno.**

```text
Input            Output
10               0 0
4 3000 10000 2   320 0
400 1000 2500    640 1
net 0 5000       1440 1
piece 0 2        2240 2
piece 0 2        4240 1
piece 0 2        5040 1
piece 0 2
piece 0 2
piece 0 1
piece 0 2
```

Network hamesha 5000 le jaata hai, isliye quality 2 shuru se chalti hai. Phir bhi player har do gine hue picks par ek step chadhta hai, aur 4240 par sirf isliye utarta hai ki wo piece 2 me taiyaar nahi.

## Samasya samjho

- Network apni speed kabhi nahi batata. Player sirf aaye hue pieces ke size aur samay jaanta hai.
- Reserve samay hai: student ko ruka video dikhne se pehle network kitni der fail ho sakta hai.
- Class se theek pehle upload hue lesson ke kuch pieces har quality me taiyaar nahi hote.

> **Note:** Pichhla jawab wahi hai jo `pick` ne sach me lautaya, tab bhi jab `top` ne use neeche roka.

## Hal tak pahuncho

### Example 1: ek baar rukna

Ek piece me 4000 ms video hai. Piece pick hote waqt reserve 3000 hai, aur piece 5000 ms leta hai. 3000 ms baad reserve 0 hai aur video 2000 ms ruka rehta hai. Piece aane par reserve 4000 hai.

**Kyun ye example?** Ruka hua samay beet gaya. Wo koi udhaar nahi jo agla piece chukaye.

### Brute force

Saare aane ke samay aur jawab rakho aur har pick par sab kuch phir se nikalo. 2000 pieces par ek jawab ke liye 2000 tak kadam.

### Optimal

Reserve ko us pal ke saath rakho jab wo sahi tha, aur dono methods ke shuru me use abhi tak lao. Speed ke liye teen pieces rakho. `pick` me pehle ginti nikaal kar use 0 kar do; sirf upar jaane wala niyam use wapas rakhta hai. Tab koi doosra niyam use saaf karna bhool nahi sakta.

## Code likho

Ek `Player` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(number of qualities) per call hai aur extra space O(number of qualities) hai.

Aam galti: Sirf speed ke peeche chalna. Phone par speed har waqt uchhalti hai, to quality bhi saath uchhlegi. Reserve chhote dips nigalne ke liye hi hai; jab wo kam bache, tabhi player ko jaldi karni hai.

**Upar dheere jao, neeche tab jao jab majboori ho, aur baaki reserve ko chhupane do.**
