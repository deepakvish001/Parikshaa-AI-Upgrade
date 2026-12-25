## Samasya

**Ek function har query ka jawab kaise de, nickname samet, aur na de paaye to wajah bataye?**

```text
Input        Output
2 2 1 3      7
north 4      fallow
pond 0       missing
north 30
pond 12
tank north
tank
pond
west
```

`tank` key nahi hai, phir bhi `sacks["tank"]` `north` dhoondh leta hai, to 30 // 4 = 7. `pond` ko divide karne par `ZeroDivisionError`. `west` par `KeyError`.

## Samasya samjho

- Nickname sirf square brackets se chalta hai, `in` ya `get` se nahi.
- 0 boriyan asli ginti hai, aur jawab 0 hai jab tak khet ke 0 acres na hon.

> **Note:** do problem saath hon to teen words ka order maayne rakhta hai.

## Hal tak pahuncho

### Example 1: abhi na gina gaya khet

Khet `east` lo jiski boriyan `None` aur 2 acres hain. Boriyon ka lookup chalta hai aur `None` deta hai, acres ka 2. Phir `None // 2` `TypeError` raise karta hai, aur uska clause `pending` deta hai.

**Kyun ye example?** ye dikhata hai ki value maujood hoke bhi kaam ki na ho sakti hai.

### Brute force

Nickname khud translate karo, phir dono dictionaries mein `in`, phir `None`, phir 0 check karo. Ye tabhi chalega jab nickname table pata ho, aur function ko wo table di hi nahi gayi.

### Optimal

Ijazat maangne ke bajay maafi maango. `sacks[name]` aur `acres[name]` padho, phir divide karo, sab ek `try` ke andar. Gayab naam par `KeyError`, division mein `None` par `TypeError`, aur 0 acres par `ZeroDivisionError` aata hai. Dono lookup division se pehle hain, isliye `missing` baaki do se pehle hai, aur `None // 0` `TypeError` deta hai, isliye `pending` `fallow` se pehle hai.

## Code likho

Input padho, `field_yield` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: pehle `name in sacks` check karna, jisse har nickname missing ban jaata hai.

**Asli operation try karo aur har error ko uske naam se pakdo.**
