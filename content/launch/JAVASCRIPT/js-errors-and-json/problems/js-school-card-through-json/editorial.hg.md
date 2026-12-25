## Samasya

**Card JSON text bankar safar kare to kaunsi keys aur array items khote ya badalte hain?**

```text
Input                    Output
1                        {"name":"asha","marks":[7,null,9]}
3                        dropped: greet
name str asha            nulled: -
greet fn                 holes: 1
marks list 3 7 undef 9
```

Card mein naam, ek function aur ek array hai. Function data nahi hai, isliye uski key chhod di jaati hai. Array ko apni teen jagah rakhni hai, isliye beech ka `undefined` `null` likha jaata hai aur ek hole ginta hai.

## Samasya samjho

- `JSON.stringify` value ko text banata hai aur `JSON.parse` text ko wapas value.
- JSON mein `undefined`, `NaN`, `Infinity` ya function ke liye koi shabd nahi.
- Objects aur arrays gayab shabd ko alag tarah sambhalte hain.

> **Note:** jo value pehle se `null` thi usne kuch nahi khoya.

## Hal tak pahuncho

### Example 1: ek card ka aana jaana

Aisa card lo jisme `fee` `Infinity`, `pet` `undefined` aur `days` `[1, NaN]` hai. Text `{"fee":null,"days":[1,null]}` banta hai. Wapas padhne par `pet` gayab hai, to wo dropped hai. `fee` hai par ab `null`, to wo nulled hai. `days` mein doosra item `null` ban gaya, to ek hole hai.

**Kyun ye example?** ek chhote card mein teen tarah ka nuksaan dikhta hai.

### Brute force

Har special value ke liye test likho: kya wo `undefined`, function, `NaN`, `Infinity` hai, aur array ke andar hai ya object ke. Ho sakta hai, par ek case bhoola to report galat.

### Optimal

Rules ko code mein andaaza mat lagao. Text banao, parse karo, aur copy ko original se milao. Jo key copy ki apni nahi wo dropped hai. Jo key kisi aur cheez se `null` bani wo nulled hai. Arrays mein jagah dar jagah milao aur badlaav gino. `Object.hasOwn` batata hai ki key hai ya nahi.

## Code likho

Input padho, `sendCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * k * m) hai aur extra space O(k * m) hai.

Aam galti: sirf `NaN` dhoondhna aur bhool jaana ki `Infinity` bhi `null` likha jaata hai.

**JSON data rakhta hai, wo sab nahi jo JavaScript object rakh sakta hai.**
