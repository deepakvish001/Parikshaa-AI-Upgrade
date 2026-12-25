## Samasya

**Ghanton ko kam se kam `g` ghante wale zyada se zyada `k` blocks me kaato taaki sabse bhaari block sabse halka ho.**

```text
Input         Output
6 3 2         8
2 2 7 1 3 3
```

Size 8 par sample 1 ke blocks ko 4, 8 aur 6 litre chahiye. Size 7 par 7 litre wale ghante ka koi padosi uske saath fit nahi hota.

## Samasya samjho

- Blocks diye gaye order me lagataar ghante hain.
- Har block me kam se kam `g` ghante hain.
- `k` se kam cylinders bhi theek hain.

> **Note:** Lamba block hamesha behtar nahi, kyunki wo badal deta hai ki baad ke blocks kahan se shuru ho sakte hain.

## Hal tak pahuncho

### Example 1: bhaari aakhri ghanta

`1 1 1 1 9` lo, `k = 2`, `g = 2`, size 11. Pehla cylinder jitna ho sake bharne se saare chhote ghante chale jaate hain aur sirf ghanta 5 bachta hai, jo bahut chhota block hai. Ghante 3 ke baad rukne par blocks 3 aur 10 litre ke hain, dono fit.

**Kyun ye example?** Isse dikhta hai ki pehle block ko kabhi jaldi rukna padta hai.

### Brute force

Ghanton aur cylinders ki table sahi hai, par `n · n · k` steps leti hai.

### Optimal

Size `S` chale to har bada size chalta hai, to us par binary search. Fixed `S` ke liye `used[end]` pehle `end` ghante theek cover karne wale kam se kam blocks hain. Pichhla badlaav `start` aisa ho ki `start ≤ end - g` aur `start` ke baad ka sum zyada se zyada `S`. `end` badhne par dono limit sirf daayen jaati hain, to deque sabse chhota `used[start]` average constant time me deta hai. `used[n] ≤ k` ho to size chalta hai.

## Code likho

Input padho, `smallestCylinder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:oxygen-cylinders-for-night-shi-run]]

Time complexity O(n log S), S is the total need hai aur extra space O(n) hai.

Aam galti: har cylinder greedy bharna, ya sirf `2g` se chhote blocks allow karna. Lambe block ko todne me ek aur cylinder lagta hai.

**Minimum length ki wajah se greedy toote, to binary search ke andar window minimum lagao.**
