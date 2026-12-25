## Samasya

**Fixed swing ka start aise chuno ki uske andar ka total score sabse bada ho.**

```text
Input     Output
3 0 1     9
2 0 4
0 3 5
-1 0 -2
```

East se north tak ke chauthai chakkar me 4 aur 5 score wale loads hain, dono sire shaamil. West wala load bahar hai, to jawab 9 hai.

## Samasya samjho

- `(a, b)` sirf swing ka size batata hai; uski length ka koi matlab nahi.
- Swing apne andar ka har load leta hai, galat wale bhi.
- Swing na karne par 0 milta hai.

> **Note:** Negative scores ke saath best swing ka kisi load par shuru hona zaroori nahi. Wo galat load ke theek baad shuru ho sakta hai.

## Hal tak pahuncho

### Example 1: entries aur exits

T 90 degree lo aur loads 10, 100 aur 200 degree par. 100 wala load tab andar aata hai jab start 10 par pahunchta hai, aur 100 ke theek baad bahar jaata hai. To start 10 par pehle dono andar hain, aur start 11 par sirf doosra.

**Kyun ye example?** Isse ek load ke do events aur band sire dikhte hain.

### Brute force

Har wo start try karo jahan swing ka koi sira load ko chhooye, aur uske theek baad bhi, aur har baar saare n loads jodo. Ye O(n²) hai, lagbhag do billion steps.

### Optimal

Set tabhi badalta hai jab aage wala kinara load tak pahunche (entry) ya peeche wala use paar kare (exit). Entry direction load ko T peeche ghumana hai: integer vector `(x*a + y*b, y*a - x*b)`. Dono tarah ke events angle se sort karo. Pehle half plane, phir `-x/y` compare karo; itne chhote numbers par do alag directions kabhi ek value par round nahi hoti. Ek direction par entries lagao, record karo, exits lagao, record karo. Pehla total un loads ka hai jinki direction 0 se T ke pehle tak hai.

## Code likho

Input padho, `bestSwing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-slew-arc-best-load-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `atan2` use karna. Tab sweep ka sira rounding error se theek wahi khisakta hai jahan load baitha hai.

**Angle sweep me integer multiplication se ghumao aur exact compare karo.**
