## Samasya

**Har plumber ko sabse chhote kaafi lambe tukde se kaat kar do aur bacha hissa rakho.**

```text
Input             Output
3 5               80 120 50 -1 20
50 120 80
60 70 40 100 20
```

Store shuru me 50, 80, 120 hai. 60 ki zaroorat 80 uthati hai aur 20 wapas karti hai. Phir 70, 120 uthata hai aur 50 wapas karta hai, to ab 50 ke do tukde hain.

## Samasya samjho

- Har serve hue plumber ke baad store badalta hai.
- Ek length ke do tukde do alag cheezein hain.
- Fail hui request kuch nahi badalti.

> **Note:** Print hone wala number kaatne se pehle ka tukda hai, bacha hissa nahi.

## Hal tak pahuncho

### Example 1: teen tukdon ka store

Tukde 30, 90, 90 aur zaroorat 40, 50, 60. Pehli zaroorat ek 90 uthati hai aur 50 wapas rakhti hai. Doosri wahi 50 poora le leti hai, kuch wapas nahi. Teesri doosra 90 uthati hai aur 30 wapas rakhti hai.

**Kyun ye example?** Isme do barabar tukde hain, ek exact cut hai, aur ek bacha hissa hai jo agla hi plumber le leta hai.

### Brute force

Har plumber ke liye har tukda scan karo aur sabse chhota kaafi lamba wala chuno. 100000 tukde aur 100000 plumbers me ye karib 10^10 steps hain.

### Optimal

Lengths ko multiset me rakho, jo sorted rehta hai aur repeats leta hai. `L` se chhota na hone wala pehla element hi chahiye wala tukda hai. Us ek element ko iterator se erase karo aur `length - L` positive ho to insert karo. Java me multiset nahi hai, to length se count wala TreeMap chalta hai. Har plumber O(log n) ka hai.

## Code likho

Input padho, `givePieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-pipe-piece-long-enoug-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n) hai.

Aam galti: C++ me multiset par `erase(value)` likhna. Wo us length ki saari copies hata deta hai, ek nahi.

**Fit hone wala sabse chhota matlab lower bound, aur multiset har cut ke baad bhi ise sahi rakhta hai.**
