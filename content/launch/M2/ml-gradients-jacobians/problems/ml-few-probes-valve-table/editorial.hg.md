## Samasya

**Sparse Jacobian ki list wali saari entries ginti ke trials mein nikaalo.**

```text
Input     Output
1         5.000000 -2.000000 4.000000 7.500000
2 3 4 2
0 0 5
0 1 -2
1 1 4
1 2 7.5
```

Valve 0 aur 2 alag gauges ko chhoote hain, isliye ek trial dono ka column dikhata hai; valve 1 ka dono ke saath ek gauge common hai, use apna trial milta hai.

## Samasya samjho

- Gauge sum dikhata hai, isliye wo tabhi kaam ka hai jab ek hi khula valve us tak pahunche.
- Jagahein pehle se pata hain, sirf values nahi.
- Bina gauge wala valve kisi bhi group mein chal jaata hai.

> **Note:** Groups ki sabse kam ginti nikaalna aam taur par mushkil hai, isliye limit ek seedhe plan ke hisaab se hai.

## Hal tak pahuncho

### Example 1: teen gauges, chaar valves

Gauge 0 valve 0 aur 1 ko mehsoos karta hai, gauge 1 valve 1 aur 2 ko, gauge 2 valve 2 aur 3 ko. Valve 0 group A mein jaata hai. Valve 1 wahan gauge 0 se rukta hai: group B. Valve 2 B mein rukta hai: group A. Valve 3 A mein gauge 2 se rukta hai: group B. Chaar ki jagah do trials.

**Kyun ye example?** Band kitna bhi lamba ho, do hi chauda rehta hai, aur trials ki ginti bhi.

### Brute force

Har valve ka ek trial hamesha sahi hai, par 10,000 valves ko 10,000 trials chahiye. Groups banane ke saare tareeke try karna kuch hi valves tak mumkin hai.

### Optimal

Valves par kram se chalo. Har gauge ke liye yaad rakho kaunse groups use kar rahe hain, ek number ke bits ki tarah. Valve ke gauges par in numbers ka or band groups batata hai; sabse neeche wala khaali group lo aur un gauges par nishaan laga do. Phir har group ko ek trial mein kholo. Entry (r, c) wahi hai jo gauge r, c ke group ke trial mein dikhata hai.

## Code likho

Input padho, `read_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + limit·(m + n)) hai aur extra space O(p + limit·(m + n)) hai.

Aam galti: Valve ko group ke sirf aakhri valve se milana. Group ka koi purana valve bhi usse gauge share kar sakta hai.

**Jo columns kisi row mein nahi milte, unhe ek saath naapa ja sakta hai.**
