## Samasya

**Pyaade gates se baayi taraf sarakte hain, har gate se har second ek. Batao kitne seconds tak kuch hilta hai.**

```text
Input         Output
6 4           5
4 0 4 0 3 2
```

Tray 3 se tray 2 me chaar pyaade jaane hain, har second ek, par aakhir me tray 3 ko bhi phir se bharna hai. Uske liye paanchva second lagta hai.

## Samasya samjho

- Saare gates trays ko second ki shuruaat me dekhte hain.
- Aakhir me baayi trays bhari hoti hain, to har gate ki aakhri crossings `G_i` pata hain.
- Jawab wo pehla time hai jab har gate `G_i` tak pahunch jaaye.

> **Note:** Jawab 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do trays jinhe rukna padta hai

s = 2 aur trays 0, 2, 2 lo. Gates 1 aur 2, har ek se 2 pyaade guzarne hain. Second 1: gate 2 ko tray 2 bhari dikhti hai, to sirf gate 1 chalta hai: 1, 1, 2. Second 2: dono chalte hain: 2, 1, 1. Second 3: gate 2 chalta hai: 2, 2, 0. Yaani 3 seconds, jabki har gate se sirf 2 guzre.

**Kyun ye example?** Isme ek gate apne padosi ki wajah se ek second khota hai.

### Brute force

Har second khelne me n steps lagte hain, aur khel 10^13 seconds se zyada chal sakta hai.

### Optimal

Maano `F_i(t)` gate `i` ki crossings hain. Tray me kitne hain, ye uske do gates se pata chalta hai, to `F_i(t+1) = min(F_i(t) + 1, F_{i-1}(t) + free_i, F_{i+1}(t) + have_{i+1})`. Kholne par ye gates par `t` steps ka sabse sasta walk hai: rukne ka cost 1, step ka cost khaali jagah ya pyaade, aur kinaare ke gates 0 rehte hain. Tray ke upar aana jaana `s ≥ 2` leta hai, do baar rukne se kam nahi, isliye sirf seedhe walks aur rukna ginte hain. Gate `i` time `t` par pura hai jab `t` steps ke andar koi gate `G_i` se kam na de. Sliding windows ise O(n) me test karti hain, aur binary search `t` nikaalta hai.

## Code likho

Input padho, `secondsToRest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pawns-sliding-to-first-trays-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `t` se lambe walks lena. Lambe bhare hisse me wo muft hote hain aur jhoothi deri dikhate hain.

**Pieces nahi, crossings gino, aur process shortest path ban jaata hai.**
