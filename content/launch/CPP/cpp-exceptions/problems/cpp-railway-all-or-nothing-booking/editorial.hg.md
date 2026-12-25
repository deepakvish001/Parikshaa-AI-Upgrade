## Samasya

**Group ko book ya cancel kaise karo ki koi bhi failure coach ko waisa hi chhode?**

```text
Input          Output
4 4            ok AB.. 2 2
B 2 0 1 2 AB   jam AB.. 2 3
B 2 2 3 4 CD   clash AB.. 2 4
B 2 0 4 2 EF   ok .B.. 1 5
C 1 0 1
```

Pehli request safal hoti hai. Doosri seat 3 ka ticket print karke seat 4 par jam hoti hai, to dono free rehti hain. Teesri seat 4 ka ticket print karti hai, phir seat 2 li hui dekhti hai, aur seat 4 phir free hai. Aakhri seat 1 cancel karti hai.

## Samasya samjho

- Teen alag cheezein throw kar sakti hain, kisi bhi entry par.
- Print count tab bhi badhta hai jab request fail ho.

> **Note:** ek request mein same seat do baar clash hai, to check ko pehli entries dikhni chahiye.

## Hal tak pahuncho

### Example 1: beech mein jam

Coach `..` lo aur seats 2 aur 1 `K` aur `L` ke liye book karo, `jam = 2` ke saath. Copy `.K` banti hai aur ek ticket print hota hai. Copy `LK` banti hai, aur doosri call throw karti hai. Unwinding mein copy destroy hoti hai; asli chart abhi bhi `..` hai aur `sold` 0.

**Kyun ye example?** kuch wapas karne ke liye code ki ek line bhi nahi likhni padi.

### Brute force

Asli chart badlo aur purane characters ki list rakho, phir `catch (...)` mein wapas rakho aur rethrow karo. Har change aur counter record ho to sahi hai, par har naya field undo code mein jodna padta hai, aur ek chhoota field sab bigad deta hai.

### Optimal

Chart aur count copy karo. List ko copies par chalo: `at()` `out_of_range` throw karta hai, galat seat state `logic_error`, aur printer apni error. Kuch pakda nahi jaata, to exception bina badle caller tak pahunchti hai. Loop ke baad strings `swap` karo aur count assign karo; dono throw nahi karte. Yahi commit hai.

## Code likho

Ek `Chart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (n + k)) hai aur extra space O(n) hai.

Aam galti: sirf printer jam ke baad wapas karna, jisse clash par aadhi family book reh jaati hai.

**Jo fail ho sakta hai wo pehle copy par karo, phir aise steps se commit karo jo fail nahi hote.**
