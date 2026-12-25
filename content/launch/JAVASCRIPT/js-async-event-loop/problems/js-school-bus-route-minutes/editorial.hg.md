## Samasya

**Har bus ko light par timer tak aur saaf raaste par sirf ek round tak kaise rokein?**

```text
Input    Output
2 2      flag down
red TS   blue stop 1
blue S   blue done
         minute 1
         red stop 1
         red stop 2
         red done
         minute 2
```

Blue ek baar `await null` se rukti hai aur kisi timer se pehle khatam ho jaati hai. Red ki light clock ke pehle timer ke peeche khadi hai. Timer ke baad doosra saaf stop sirf ek round leta hai, isliye dono lines saath aati hain.

## Samasya samjho

- `T` par poori microtask queue aur purane timers pehle nikal jaate hain.
- `S` par sirf intezaar wale microtasks pehle nikalte hain.

> **Note:** clock har timer par ek minute likhti hai, isliye pata chalta hai ki kaunsi bus sach mein ruki.

## Hal tak pahuncho

### Example 1: beech mein ek light

Route `STS` wali bus `red` aur 2 ki clock. Ek round baad wo stop 1 likhti hai. Light par wo timer lagati hai, jo clock ke pehle timer ke peeche hai. To `minute 1` aata hai, phir stop 2 aur ek round baad stop 3 aur done line. Phir `minute 2`.

**Kyun ye example?** dono tarah ke intezaar se clock ki lines alag jagah aati hain.

### Brute force

Koi har light ke liye bina await kiye timer laga de aur andar line likhe. Tab loop aage nikal jaata hai, saaf stops pehle likhe jaate hain, aur ek bus ke stops ulte seedhe aate hain.

### Optimal

Timer callback leta hai, promise nahi. Promise khud banao, `new Promise((resolve) => setTimeout(resolve, 0))`, aur use await karo. Saare 0 ms timers first in, first out chalte hain, aur do timers ke beech har microtask chal jaata hai. Saaf raaste ke liye `await null` kaafi hai. Loop har bus ka order banaye rakhta hai.

## Code likho

Input padho, `ride` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total stops) hai aur extra space O(b) hai.

Aam galti: `await setTimeout(...)` likhna; ye timer object ko await karta hai, jisme sirf ek round lagta hai.

**Callback ko await karna ho to use promise mein lapeto.**
