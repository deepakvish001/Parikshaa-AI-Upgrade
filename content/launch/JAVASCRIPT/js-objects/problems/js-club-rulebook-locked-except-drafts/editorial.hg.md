## Samasya

**Kaunsa function poori nested rulebook ko read only banata hai, `draft` ke andar wale hisson ko chhod kar?**

```text
Input                                       Output
{"fees":{"senior":500},"draft":{"cap":3}}   locked
0                                           written
3                                           locked
set fees.senior 0                           {"fees":{"senior":500},"draft":{"cap":4}}
set draft.cap 4
del draft
```

`fees.senior` andar ke object mein hai jise tumhare function ne freeze kiya, isliye write mana ho jaati hai. `draft.cap` khule hisse mein hai aur badal jaata hai. `draft` ko delete karna book mein badlav hai, aur book frozen hai.

## Samasya samjho

- Frozen object write, nayi key aur delete teeno mana karta hai, aur strict mode mein error throw karta hai.
- Pehle liya hua reference usi object ko dikhata hai, isliye copy freeze karne se kuch nahi bachta.

> **Note:** jo hissa pehle se frozen hai uske andar khule objects ho sakte hain.

## Hal tak pahuncho

### Example 1: do level ki fee table

`{"nets":{"slot":{"hour":6}}}` lo. Book freeze karne se `nets` badla nahi ja sakta, par `nets.slot.hour` ab bhi badalta hai. Isliye function `nets` aur phir `slot` par bhi jaata hai aur dono ko freeze karta hai. Ab `hour` par write error deti hai.

**Kyun ye example?** `Object.freeze` ki ek call sirf ek level tak jaati hai, aur yahan number teen level neeche hai.

### Brute force

Har level ke liye ek loop likho: book freeze karo, phir uski values, phir unki values. Har naye level ko naya loop chahiye, isliye anjaan depth wali book mein koi hissa khula reh hi jaata hai.

### Optimal

Jo object mila hai use freeze karo. Phir uski har entry dekho. Key `draft` hai to us value ko chhod do. Warna value `null` nahi hai aur uska `typeof` `"object"` hai to usi function ko us par call karo. Array bhi object hai, isliye wahi line use bhi sambhal leti hai. Har hissa ek baar dekha jaata hai.

## Code likho

Input padho, `lockRules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) hai aur extra space O(d) hai.

Aam galti: `Object.isFrozen` sach bole to wahin se laut jaana; ho sakta hai kisi ne us object ko sirf bahar se freeze kiya ho.

**Freeze ek level ka hota hai, isliye deep lock ka matlab poore tree par chalna hai.**
