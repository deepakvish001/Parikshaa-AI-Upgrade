## Samasya

**Har hook par kam se kam kitne costumes hon ki har actor taiyaar ho jaaye.**

```text
Input   Output
2 3     2
1 1
1 1
2 1
```

Hook 1 akele do actors ko deta hai, to wahan 2 costumes chahiye. Hook 2 teesre actor ko deta hai.

## Samasya samjho

- Hissa aage ki taraf jaata hai aur hook n se hook 1 par nikal sakta hai.
- Har hook par barabar c costumes.
- Rack me 10^9 hooks ho sakte hain, to sirf actors ke aas paas wale hooks maayne rakhte hain.

> **Note:** Circle ka koi pehla hook nahi hota, to seedha left se right greedy kahan se shuru ho.

## Hal tak pahuncho

### Example 1: chaar hooks par chaar actors

Hisse (4,1), (4,1), (2,3), (2,3) aur c = 1. Do baar bichao: hooks 4 aur 5 pehle do ko, hooks 2 aur 3 agle do ko dete hain, aur doosra chakkar yahi dohrata hai. Saare 8 ko mil gaya, to c = 1.

**Kyun ye example?** Wrap karne wale actors ko pehla hook chahiye, jo hook 5 hi hai.

### Brute force

Har c aazmao aur actors ko alag costumes se match karo. 30000 actors par bahut slow.

### Optimal

Bada c hamesha madad karta hai, to us par binary search, ceil(k / n) se shuru, kyunki rack me k costumes hone hi chahiye. Rack ko 2n hooks tak kholo aur har actor ko dono chakkar me daalo. Hooks par chalo aur c costumes un intezaar karne walon ko do jinka end sabse pehle hai; khaali hooks kood jaao. Saari 2k copies serve ho gayin to circle ke kisi bhi chhote hisse me costumes se zyada actors nahi hain. k ≤ c·n se lambe hisse bhi theek hain. Yahi Hall ki shart hai, to c chalta hai. Aur agar c chalta hai to wahi baant har chakkar me dohra kar saari copies serve ho jaati hain.

## Code likho

Input padho, `fewestPerHook` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-rack-fewest-per-hook-run]]

Time complexity O(k log² k) hai aur extra space O(k) hai.

Aam galti: rack sirf ek baar kholna, jisse pehle hooks do baar bant jaate hain, ya ye bhoolna ki c · n kam se kam k ho.

**Circle ho to do baar kholo aur saari copies check karo.**
