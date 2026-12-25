## Samasya

**Base `a` me diya number base `b` me dobara likho.**

```text
Input     Output
1         101111
16 2 2F
```

Base 16 me code `2F` ka matlab `2 × 16 + 15 = 47` hai. 47 ko baar baar 2 se bhaag dene par remainders 1, 1, 1, 1, 0, 1 milte hain. Inhe aakhri se pehle tak padho: `101111`.

## Samasya samjho

- `a` wo base hai jisme code likha hai, aur `b` wo base jisme tumhe likhna hai.
- Letter bhi digit hai: `A` ki value 10 aur `Z` ki 35 hai.
- Number khud nahi badalta. Sirf likhne ka tarika badalta hai.

> **Note:** Value 10^15 tak ho sakti hai, isliye C, C++ aur Java me 64-bit type chahiye.

## Hal tak pahuncho

### Example 1: base 5 se base 8 tak

Code `342` ko base 5 se base 8 me le jao. Padho: 3, phir `3 × 5 + 4 = 19`, phir `19 × 5 + 2 = 97`. Ab 8 se bhaag do: 97 se remainder 1 aur 12 bachta hai, 12 se remainder 4 aur 1 bachta hai, 1 se remainder 1. Aakhri se pehle tak jawab `141` hai.

**Kyun ye example?** Dono me se koi base ten nahi hai, to dikhta hai ki beech ki value hi dono likhaavaton ko jodti hai.

### Brute force

Value nikaalo, naye base ki powers ki list banao, aur har power ko jitni baar ho sake ghatao. Ye sahi hai, par list rakhni padti hai aur baar baar ghata kar ginna padta hai.

### Optimal

Left se right padhte hue right me ek aur digit aane ka matlab hai ki purani value ek jagah upar gayi, to `value = value * a + digit`. Likhne ke liye dekho ki `value = b * (value // b) + value % b`. Pehla hissa base `b` me zero par khatam hota hai, to `value % b` hi aakhri digit hai. Agle digit ke liye `b` se bhaag do aur dohraao. Zyada se zyada 50 digits andar ya bahar jaate hain, to har parcel fast hai.

## Code likho

Input padho, `changeBase` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-parcel-code-base-change-run]]

Time complexity O(L) per parcel, L is at most 50 hai aur extra space O(L) hai.

Aam galti: ye bhoolna ki zero ka bhi ek digit hota hai. Value positive rehne tak chalne wala loop uske liye kuch print nahi karta.

**Digits andar, beech me value, remainders bahar.**
