## Samasya

**Aisa promise kaise banayein jiska faisla bahar se ho sake, aur batayein ki kaunsi call chali?**

```text
Input     Output
1 1 3     true 1=ok:5
yes 1 5   false
yes 1 9   kept
ask 1
```

Slip 1 pehle `resolve(5)` se fulfil hoti hai. Doosri call ko state `empty` nahi milti, isliye wo `false` return karti hai aur kuch nahi badalta.

## Samasya samjho

- `wait` `resolve` ko number nahi, promise deta hai.
- Slip sirf usi command par print hoti hai jisme wo settle hoti hai.

> **Note:** faisla hona aur settle hona do alag pal hain.

## Hal tak pahuncho

### Example 1: follow aur der se aaya inkaar

Slip 2 ko office 3 ka intezaar karne ko kaha jaata hai. Call `true` return karti hai aur state `waiting` hai. Ab `reject(9)` `false` return karta hai. Baad mein office 3 4 se toot-ta hai, aur slip 2 4 ke saath `returned` ho jaati hai.

**Kyun ye example?** inkaar kisi jawab se pehle aata hai, phir bhi der ho chuki hai.

### Brute force

Office ke promise ko khud subscribe karo aur jawab aane par slip settle karo. Beech mein slip khuli lagti hai, isliye seedhi call ghus kar jeet jaati hai.

### Optimal

`new Promise` ke diye dono functions rakho. Apni ek state rakho jo call accept hote hi `empty` se hat jaaye, aur `resolve` va `reject` dono mein sabse pehle use check karo. Promise ko seedha native resolve function ko do, wo khud uske peeche chalta hai. Use sirf isliye dekho ki `waiting` ko `kept` ya `returned` bana sako.

## Code likho

Input padho, `makeSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(d) hai.

Aam galti: value aane par flag badalna, jisse waiting slip abhi khuli maani jaati hai.

**Promise ka faisla pehli call par ho jaata hai, chahe wo bahut baad mein settle ho.**
