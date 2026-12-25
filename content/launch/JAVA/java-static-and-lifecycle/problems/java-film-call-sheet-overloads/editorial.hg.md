## Samasya

**`call` naam ke kaunse methods har kism ke argument ko sahi note tak bhejte hain?**

```text
Input        Output
4            int:7
int 7        box:7
integer 7    group:2:7
list 2 3 4   int:97
char a
```

`int` wala `7` `call(int)` se exact match karta hai, jabki `Integer` `call(Integer)` se exact match karta hai. Do numbers sirf varargs method mein fit hote hain, aur `char` widen hokar `int` banta hai.

## Samasya samjho

- Method calling code mein likha type tay karta hai, value nahi.
- Varargs method tabhi try hota hai jab koi aur method fit na ho.

> **Note:** `int[]` seedha `int...` parameter mein jaata hai.

## Hal tak pahuncho

### Example 1: ek `short` aur ek `Long`

Value 4 wale `short` ko `call(short)` nahi milta, to Java use widen karke `call(int)` leta hai: `int:4`. Value 4 wale `Long` object ka apna koi method nahi. `call(long)` ke liye unboxing chahiye, par `call(Object)` uske bina fit hai, isliye note `obj:4` hai.

**Kyun ye example?** ek hi number sirf types alag hone se do notes deta hai.

### Brute force

`byte`, `short` aur `char` ke liye bhi alag method likho. Chalta hai, par bahut saari copies banti hain jo kuch nahi jodti.

### Optimal

Teen rounds mein socho. Pehle round mein exact match, widening aur parent types. Doosre mein boxing aur unboxing judti hai. Teesre mein varargs. `call(int)`, `call(long)`, `call(Integer)`, `call(Object)` aur `call(int...)` ho to yahan har argument pehle round mein apni jagah paa leta hai, sivaay zero ya kai values wali lists ke. Group ka sum `long` mein jodo.

## Code likho

Ek `CallSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total) hai aur extra space O(1) hai.

Aam galti: ye sochna ki `call(Object)` hote hue bhi `Integer` `call(int)` tak jaayega; wo `call(Object)` mein jaata hai.

**Widening boxing se pehle aati hai, aur varargs sabse aakhir mein.**
