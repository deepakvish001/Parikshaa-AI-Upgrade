## Samasya

**Har ghante kitni machines kiraye par hain aur sab kharch jod kar 1000 requests kitne ki padti hain, ye nikalo.**

```text
Input                     Output
1                         13 3490.000000 19.388889 0.264706
2 0.5 0.8 1 200.00 0.50
1000 200 10000 500
10.00 40.00
```

Aadhi requests cache mein nahi miltin aur har ek 0.5 second leti hai. Busy 0.8 ke saath ghanton mein 4 aur 13 machines hain, aur 180 hazaar requests par 3490 rupaye matlab 1000 ke 19.39.

## Samasya samjho

- Do tarah ke tokens ki speed alag hai: likhna padhne se bahut dheema hai.
- `busy` se machines ki ginti badalti hai, kaam ki maatra nahi.
- `least` khaali ghanton mein bhi lagta hai.

> **Note:** Rate card par rupaye per ghanta likha hota hai. Ek jawab ka daam utna hi is par tika hai ki machines kitni bhari hain, aur chhoti apps zyada paisa intezaar ka deti hain.

## Hal tak pahuncho

### Example 1: ek shaam

Do ghante, 5 aur 9 requests per second, cache nahi, har ek 0.4 second, busy 0.5, kiraya 100. Need 4 aur 7.2 hai, isliye 4 aur 8 machines, 1200 rupaye. Requests: 14 guna 3600 yaani 50,400. Isliye 1000 ke 23.81.

**Kyun ye example?** Pehli need theek poora number hai aur doosri nahi, isliye dono niyam dikhte hain.

### Brute force

Har ghante ek ek machine badhao jab tak need poori na ho. Sahi hai, par jab ghante ko hazaaron chahiye tab dheema.

### Optimal

Har ghante ka kaam ek array mein nikalo, `busy` se divide karo, chhoti chhoot ghatao aur upar round karo. `least` tak uthao. Phir teen jod sab dete hain: kiraye ke liye machine ghante, requests ke liye load guna 3600, aur idle share ke liye kaam.

## Code likho

Input padho, `request_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf machine tak pahunchi requests se divide karna. Cache ne unhe kam kiya, par jawab to saare riders ko mila.

**Har ghante ko upar round karo, phir jitnon ko jawab mila un sab se divide karo.**
