## Samasya

**Kam se kam swaps batao jisse ball theek k passes ke baad pehli baar player 1 ke paas aaye.**

```text
Input             Output
8 7               2
2 1 4 5 3 7 6 8
```

Player 1 ke ghere me 2 players hain aur k 7 hai, to D = 5. Do sabse bade doosre ghere 3 aur 2 ke hain, jo theek 5 hai.

## Samasya samjho

- Passes players ko ghero me baant deti hain, aur ball player 1 ke ghere me ghoomti hai.
- Alag ghero ke do players ko swap karne se ghere jud jaate hain. Ek hi ghere ke do ko swap karne se wo do hisson me, kisi bhi lambai me, kat jaata hai.
- Player 1 ke ghere me theek k players chahiye.

> **Note:** Jodne me jagah se fark nahi padta: agla cut jude ghere ko kahin bhi kaat sakta hai.

## Hal tak pahuncho

### Example 1: jab ek extra swap chahiye

Ghere ke sizes 1 (player 1), 4 aur 4 lo, k = 4. D = 3. 4 wala ek ghera kaafi hai par theek 3 nahi, to jodo aur kaato: 2 swaps.

**Kyun ye example?** Isse dikhta hai ki kam se kam D tak pahunchna aur theek D banana alag baatein hain.

### Brute force

Passes ke saare orders me khojo, ek baar me ek swap. Ye n! hain, to sirf kuch players par chalta hai.

### Optimal

Player 1 ka ghera k se bada ho to ek swap use k tak kaat deta hai. Warna D = k minus uska size. Har swap zyada se zyada ek aur ghera la sakta hai, to kam se kam m swaps chahiye, jahan m bade ghere D tak pahunchte hain. Theek m swaps me cut nahi ho sakta, to koi m ghere theek D banane chahiye; har sum ke liye kam se kam ghere rakhne wala knapsack ye jaanchta hai, jisme barabar sizes 1, 2, 4, ... ghero ke bundles me jaate hain. Nahi to m ghere jodo aur ek baar kaato: m + 1.

## Code likho

Input padho, `fewestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ball-returns-after-exactly-k-p-run]]

Time complexity O(n · sqrt(n)) hai aur extra space O(n) hai.

Aam galti: exact fit ke liye sirf m sabse bade ghero ko dekhna.

**Swap ghere jodta ya kaatta hai; pehle jod gino, phir poocho ki cut bach sakta hai ya nahi.**
