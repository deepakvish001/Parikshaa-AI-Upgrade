## Samasya

**Maujood shelf ka array safely kaise badlein, khud se bhi?**

```text
Input     Output
2 2       3 9 2 3
3 1 2 3   3 1 2 3
1 7
1 2 1
4 1 0 9
```

`shelf 2 = shelf 1` se shelf `2` ko apna `1 2 3` milta hai, jabki usme sirf ek book thi. Baad ka write sirf shelf `1` ki position `0` badalta hai.

## Samasya samjho

- Assignment pehle se bani shelf par chalta hai jiske paas apna array hai.
- Ginti alag ho sakti hai, isliye array badalna padta hai.
- `a = b` ka result khud `a` hai.

> **Note:** `a = a` mein source aur target ek hi object hai, to pehle free karne se source hi mit jaata hai.

## Hal tak pahuncho

### Example 1: shelf khud ko assign

Shelf mein `4 2` hai. `s = s` chalne par operator naya array banata hai, purane se `4 2` usme copy karta hai, purana free karke naya rakhta hai. Shelf abhi bhi `4 2` padhti hai.

**Kyun ye example?** purana array copy khatam hone tak zinda raha.

### Brute force

Pehle source ko spare `vector` mein copy karo, shelf ka array free karo, dobara memory lo aur spare se copy karo. Sahi hai par do baar copy karta hai.

### Optimal

`other.count` slots lo, books copy karo, phir purana array `delete[]` karo, naya pointer aur count rakho, aur `return *this`. Is order mein self assignment ke liye alag check nahi chahiye. Reference return karne se `a = b = c` aur `(a = b).set(...)` asli shelves par chalte hain. Har assignment mein utne steps jitni source mein books hain.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * c) hai aur extra space O(m * c) hai.

Aam galti: purana array pehle delete karna, ya `Shelf` value se return karna, jisse result par write temporary mein chala jaata hai.

**Purani cheez chhodne se pehle nayi taiyaar kar lo.**
