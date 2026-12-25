## Samasya

**Sabse kam swaps batao jinse har bachcha apne partner ke saath ek bench par ho.**

```text
Input             Output
4                 2
1 3 7 8 4 5 2 6
```

Child 2, child 1 ke paas aata hai, phir child 3, child 4 ke paas. Teen benches kharab thi aur do swaps se sab theek.

## Samasya samjho

- `seat` me seat 1 se 2m tak ke bachche hain, aur seats 2i-1 aur 2i ek bench hai.
- Odd bachche ka partner agla number hai, aur even bachche ka pichhla number.
- Sirf swaps ki ginti print hoti hai.

> **Note:** Pair kisi bhi bench par aur kisi bhi order me baith sakta hai.

## Hal tak pahuncho

### Example 1: teen benches ka ek ring

2 3, 4 5, 6 1 lo. Child 2 ko 1 chahiye, to 1 aur 3 swap karo: benches 2 1, 4 5, 6 3. Child 4 ko 3 chahiye, to 3 aur 5 swap karo: ab 4 3 aur 6 5. Kul 2 swaps.

**Kyun ye example?** Teeno benches kharab hain, par aakhri wali doosre swap se apne aap theek ho jaati hai.

### Brute force

Har possible swap try karo, phir uske baad har swap, level dar level, jab tak saare pairs saath na ho. Seatings bahut tezi se badhti hain, to ye sirf kuch hi benches par chalta hai.

### Optimal

Kharab bench me left bachcha rakho aur uske partner ko right seat par swap karo. Ye ek swap us bench ko hamesha ke liye poora kar deta hai. Jin benches par partners bante hain unhe juda hua maano: k benches ke group ko kam se kam k-1 swaps chahiye, aur greedy utne hi leta hai. Position array partner ki seat turant deta hai, aur use dono hile hue bachchon ke liye update karo.

## Code likho

Input padho, `fewestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-bench-partner-swap-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: kharab benches ka aadha print karna. Lambe ring ko zyada swaps chahiye. Doosri galti: swap ke baad sirf ek bachche ki position update karna.

**Har swap se ek seat hamesha ke liye theek karo, aur positions taaza rakho.**
