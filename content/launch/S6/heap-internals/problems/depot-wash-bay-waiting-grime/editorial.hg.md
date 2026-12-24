## Samasya

**Har khaali bay event par batao ki gandagi plus wait sabse zyada kis wait karti bus ka hai.**

```text
Input   Output
7       2 1 3 0
1 5
2 9
8 12
9 0
10 0
11 0
12 0
```

Minute 9 par bus 2 ka score sabse bada hai. Minute 10 par bus 1 aur 3 barabar hain, to chhota number jeetta hai. Phir bus 3, aur aakhri event par koi bus nahi.

## Samasya samjho

- `g[i] > 0` matlab arrival aur `g[i] = 0` matlab khaali bay.
- Bus ka score har minute badalta hai.
- 0 jawab matlab bay khaali baitha rehta hai.

> **Note:** Minute `T` par score `g + (T - arrival)` hai, jise `(g - arrival) + T` likh sakte hain.

## Hal tak pahuncho

### Example 1: ek saaf bus jisne lamba wait kiya

2 gandagi wali bus minute 1 par aur 8 wali minute 10 par aati hai. Bay minute 10 par khaali hai. Pehla score 2 + 9 = 11 aur doosra 8 hai, to bus 1 dhulti hai, chahe wo zyada saaf hai.

**Kyun ye example?** Isse dikhta hai ki sirf gandagi faisla nahi karti, wait wala hissa matter karta hai.

### Brute force

Saari wait karti buses list me rakho aur har khaali bay par har score nikalo. 50000 buses aur 50000 events par ye lagbhag 2.5 billion steps hai.

### Optimal

Ek pal me `T` har bus ke liye same hai, to best bus sabse bade `g - arrival` wali hai, jo arrival par hi tay ho jaata hai. `(arrival - g, number)` min-heap me daalo. Arrival ek item push karta hai aur khaali bay sabse chhota pop karta hai. Har step O(log q) hai.

## Code likho

Input padho, `washOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-wash-bay-waiting-grime-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: heap me sirf gandagi daalna, ya har minute har score update karne ki koshish.

**Jab saari priorities barabar badhti hain, to wo hissa compare karo jo nahi badalta.**
