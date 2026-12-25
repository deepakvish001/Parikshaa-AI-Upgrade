## Samasya

**Do windows ek saath seats book karein aur koi seat do baar na bike, kaise?**

```text
Input   Output
5 3     2 1
2 2     0 1
2 2     1 0
1 1
```

Pehla turn `2 + 2` seats leta hai aur `1` bachti hai. Ab `2` ki request poori nahi ho sakti, par `1` ki ho sakti hai.

## Samasya samjho

- `2` windows wala turn aapka method do threads mein ek saath chalata hai.
- Dono wahi `k` maangti hain, isliye safal hone walon ki ginti fixed hai.

> **Note:** check aur badlav tabhi safe hain jab badlav ko pata chale ki check purana ho chuka hai.

## Hal tak pahuncho

### Example 1: aakhri seats

Maano `4` seats bachi hain aur dono windows ko `3` chahiye. Dono `4` padhti hain. Pehli `compareAndSet(4, 1)` karke jeet jaati hai. Doosri wahi call karti hai par value ab `1` hai, to `false` milta hai. Wo `1` padhti hai, `1 < 3` dekhti hai aur mana karti hai. Dono ko `2` chahiye hoti to doosri `2` padhkar safal hoti.

**Kyun ye example?** isme retry aur doosra check dono chahiye, jo aksar bhoolte hain.

### Brute force

Check aur ghatane ko ek lock se bachao. Sahi hai, par lock ke andar dheemi window doosri ko rok deti hai.

### Optimal

`compareAndSet(old, new)` tabhi likhta hai jab value abhi bhi `old` ho, ek atomic step mein. To ginti padho, kam ho to mana karo, aur chhoti ginti set karne ki koshish karo. Set fail ho to ginti badal gayi, wapas jaakar phir padho aur phir check karo. Koi lock nahi pakda jaata, aur kam se kam ek window hamesha aage badhti hai.

## Code likho

Input padho, `book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ek baar check karke sirf set ko retry karna; retry wo seats bech sakta hai jo doosri window le chuki hai.

**Retry mein check bhi dohrao, sirf write nahi.**
