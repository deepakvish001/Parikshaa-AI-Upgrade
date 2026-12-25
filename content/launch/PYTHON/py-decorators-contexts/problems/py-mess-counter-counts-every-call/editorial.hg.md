## Samasya

**Kaunsa decorator har function ki calls alag gine, function ka kaam badle bina?**

```text
Input   Output
3       plate for roll 12
P 12    curry 2 for roll 7
C 7 2   plate for roll 30
P 30    2 1
```

Do requests `plate` par gayi aur ek `curry` par, isliye aakhri line `2 1` hai.

## Samasya samjho

- Function ke upar `@count_calls` ka matlab hai `plate = count_calls(plate)`.
- Fail hone wala order bhi call hai, to use ginna hai.
- Dono functions apna number kabhi share nahi karte.

> **Note:** ginti kisi bhi call se pehle poochi ja sakti hai, isliye wo shuru se honi chahiye.

## Hal tak pahuncho

### Example 1: ek order jo fail hota hai

`curry` ko decorate karo aur `0` spoons se call karo. Wrapper pehle `wrapper.calls` mein ek jodta hai, phir asli function call karta hai, jo raise karta hai. Exception wrapper se hokar program tak jaati hai, aur `curry.calls` pehle hi `1` hai.

**Kyun ye example?** isse dikhta hai ki `+= 1` ki jagah matter karti hai.

### Brute force

Main loop mein do variables rakho aur har counter call ki jagah ek jodo. Do functions ke liye chalta hai, par har naye function ko naye variables aur nayi lines chahiye.

### Optimal

Decorator har decorate hone wale function ke liye ek baar chalta hai. Har baar naya wrapper banta hai, isliye us wrapper par rakha attribute sirf ek function ka hota hai. Wrapper return karne se pehle `wrapper.calls = 0` set karo. Andar pehle ek jodo, phir `fn(*args)` return karo, taaki result aur exception caller tak waise hi pahunche.

## Code likho

Input padho, `count_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `fn` ke return ke baad ek jodna; jo call raise karti hai wo us line tak pahunchti hi nahi.

**Wrapper har baar naya object hota hai, isliye per-function state ke liye achha ghar hai.**
