## Samasya

**Batao ki flight network me koi aisa round trip hai ya nahi jiska total net fare zero se kam ho.**

```text
Input    Output
3 3      YES
1 2 2
2 3 -4
3 1 1
```

1, 2, 3 aur wapas 1 udne me 2, phir -4, phir 1 lagta hai. Total -1 hai, to jawab YES.

## Samasya samjho

- Flights one-way hain, aur loop kisi bhi airport se shuru ho sakta hai.
- Sirf zero se strictly kam total ginte hain.
- Airport se usi airport ki ek flight bhi loop hai.

> **Note:** Akela negative fare koi dikkat nahi. Dekhna ye hai ki wapas aakar bhi tum faayde me ho ya nahi.

## Hal tak pahuncho

### Example 1: jaana aur wapas aana

Airports 1 aur 2 lo: 1 se 2 ka fare 3 aur 2 se 1 ka -5. Dono 0 se shuru hote hain. Airport 1 -5 par aata hai, phir airport 2 -2 par, phir airport 1 -7 par, aur ye kabhi rukta nahi.

**Kyun ye example?** Isse dikhta hai ki paying loop values ko hamesha girata rehta hai.

### Brute force

Bina repeat wale har loop ko likho aur uske fares jodo. Loops ki ginti factorial jaisi badhti hai, to ye bas thode se airports par chalega.

### Optimal

Har airport ko value 0 do, matlab trip wahan se free me shuru ho sakta hai. Pass dar pass flights ke saath values kam karo. Paying loop na ho to har airport ki best value zyada se zyada n - 1 flights wale route se aati hai, isliye n-va pass kuch nahi badalta. Agar n-va pass bhi kuch kam kare, to paying loop zaroor hai. Koi pass shaant rahe to wahin ruk sakte ho.

## Code likho

Input padho, `hasPayingLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fare-loop-that-pays-you-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: sirf airport 1 se shuru karna aur baaki ko infinity dena. Network ke jis hisse tak airport 1 pahunchta hi nahi, wahan ka loop kabhi nahi dikhta.

**n - 1 passes ke baad bhi value gire to samjho negative cycle hai.**
