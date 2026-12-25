## Samasya

**Do nested sheets ke saare farak ek tay order mein kaise likhoge?**

```text
Input                                           Output
1                                               3
{"cap":"asha","fee":{"junior":0},"kit":[1,2]}   ~ cap
{"fee":{"junior":0,"senior":5},"cap":"ravi"}    + fee.senior
                                                - kit
```

Sample 1 mein `before` par chalte hue `cap` milta hai (badla), `fee` (dono objects, to andar dekho) aur `kit` (hat gayi). `fee` ke andar ki nayi key `senior`, `kit` se pehle aati hai.

## Samasya samjho

- Dono taraf object ho to kholo; warna poori value ek saath compare karo.
- `Object.keys` word keys ko usi order mein deta hai jis mein wo judi thi.

> **Note:** `0` ya `null` wali key bhi key hi hai.

## Hal tak pahuncho

### Example 1: ek chhoti sheet

`before` lo `{"toss":"won","over":{"six":1}}` aur `after` lo `{"over":{"six":1,"four":2},"venue":"pune"}`. `toss` `after` mein nahi hai, to `- toss`. `over` dono taraf object hai: `six` barabar, `four` nayi, to `+ over.four`. Aakhir mein nayi upar wali key `+ venue` deti hai.

**Kyun ye example?** teeno kism ki lines aati hain, aur andar ki nayi key upar wali se pehle aati hai.

### Brute force

Dono sheets ke saare paths do lists mein jama karo aur har entry ko doosri list mein dhoondo. Ye slow hai, aur sahi order rakhna ya hati hui branch par rukna mushkil ho jaata hai.

### Optimal

`before` ki entries par loop chalao. `after` mein wo key nahi to hatne ki line do. Dono values plain objects hon to path mein ek key jod kar function call karo. Warna deep compare karo aur alag ho to badlav likho. Doosra loop `after` par chalta hai aur wo keys batata hai jo `before` mein nahi.

## Code likho

Input padho, `changes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) hai aur extra space O(d) hai.

Aam galti: hati key pakadne ke liye `if (!after[key])` likhna; phir zero wali value hati hui lagti hai.

**Pehle poochho key hai ya nahi, phir ye ki usme kya hai.**
