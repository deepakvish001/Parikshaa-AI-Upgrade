## Samasya

**Alag alag size ke dabbon wali shelf kaise sambhalein, jisme sabse der se unused dabba pehle hate?**

```text
Input            Output
6                -
2 2              -
put 1 rice 5 1   5
put 1 dal 7 1    dal
get 1 rice       -1
put 1 jam 9 1    5
get 1 dal
get 1 rice
```

`get 1 rice` ke baad purane se naye ka order `dal`, `rice` hai. `jam` ke liye jagah nahi hai, isliye `dal` hatta hai.

## Samasya samjho

- `get` aur `put` use ginte hain, `peek` nahi.
- Jagah units mein ginti hai, isliye ek `put` kai dabbe hata sakta hai.

> **Note:** jagah banane se pehle usi name ka purana dabba utaaro.

## Hal tak pahuncho

### Example 1: bada dabba aata hai

6 units ki shelf par `x` (2), `y` (2), `z` (2) hain, purana pehle. `get x` se order `y, z, x` hota hai. 3 units ka dabba pehle `y`, phir `z` hatata hai; ab 2 units bhare hain aur wo fit ho jaata hai.

**Kyun ye example?** isme do baar hatana padta hai aur refresh par nirbhar hai.

### Brute force

Har dabbe ke aakhri use time wala array, jisme har `put` par sabse purana dhundo aur sizes jodo. Hazaaron dabbon par har operation sab par chalta hai.

### Optimal

`Map` keys ko set karne ke order mein rakhta hai. `delete` aur `set` se refresh karo, to pehli key hatane wali hai. `used` ka running total rakho. `put` mein purana dabba hatao, naya kabhi fit na ho sakta ho to ruk jao, warna fit hone tak shuru se hatate raho.

## Code likho

Ek `ShelfCache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: sirf ek dabba hatana, ya dobara `put` ko purani jagah par hi rehne dena.

**Ek `Map` aur ek running total, poora LRU cache ban jaata hai.**
