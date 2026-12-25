## Samasya

**Kam se kam `n` helmets sabse kam raqam me kharido.**

```text
Input               Output
23 50 10 400 5 30   980
```

Bina carton order 1150 ka hai. Ek carton 1080, do carton 980 aur teen carton 1230 ke padte hain, to jawab 980 hai.

## Samasya samjho

- Ek carton me `k` helmet hain aur zyada se zyada `m` carton le sakte ho.
- Fee `f` tabhi ek baar lagti hai jab koi carton ho, warna nahi.
- Extra helmet lena allowed hai, to order `n` se upar ja sakta hai.

> **Note:** Carton tab bhi faayde ka ho sakta hai jab wo zaroorat se zyada helmet laaye. Aur sirf fee ki wajah se ghaate ka bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: ek limit jo order ko rokti hai

n = 29, s = 100, k = 10, c = 500, m = 2 aur f = 10 lo. Bina carton 2900. Ek carton par 500 aur 1900 aur 10, yaani 2410. Do carton par 1000 aur 900 aur 10, yaani 1910. Teesra carton allowed nahi, to jawab 1910 hai.

**Kyun ye example?** Teesra carton sasta padta, par limit rokti hai, isliye har count ko `m` tak kaatna padta hai.

### Brute force

0 se shuru karke carton ki har ginti try karo aur baaki akele helmet se bharo. `k = 1` aur badi values par ye billions of tries hain, zaroorat se bahut slow.

### Optimal

Maan lo `x` cartons ki ginti hai. Jab tak `x` cartons zaroorat paar nahi karte aur `x` kam se kam 1 hai, ek aur carton cost me `c - k*s` jodta hai, har baar utna hi. To us range ka best uske do siron me se ek par hai. Zaroorat ke aage sirf pehla rounded-up count kaam aa sakta hai. Bachte hain counts 0, 1, `n // k` aur `n / k` upar round karke, sab `m` tak kaate hue.

## Code likho

Input padho, `cheapestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helmet-order-carton-loading-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: sirf isliye carton lena ki carton me ek helmet sasta hai. Fee ki wajah se kuch akele helmet phir bhi behtar ho sakte hain.

**Jab cost seedhi line me chale, to sirf sire check karo.**
