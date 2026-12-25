## Samasya

**Sabse pehle kitni khuli lanes ke baad koi ek region saari k kinds bechta hai, ye nikaalo.**

```text
Input       Output
5 3 5       4
1 2 1 3 2
1 2
3 4
2 1
3 5
2 3
```

Sample 1 me teen lanes ke baad regions ki kinds {1, 2}, {1, 3} aur {2} hain. Chauthi lane stall 5 ko region {3, 4} se jodti hai, jise teeno mil jaati hain.

## Samasya samjho

- Lanes regions ko sirf jodti hain, todti nahi, to jawab ek hi pehla pal hai.
- Region tab achha hai jab usme saari k alag kinds hon; ek kind ke do stalls ek hi baar ginte hain.
- k = 1 ho to har akela stall pehle se achha hai, to jawab 0 hai.

> **Note:** Har region ki sirf kinds ki ginti pata ho, to do regions jodna sambhav nahi.

## Hal tak pahuncho

### Example 1: dono taraf ek hi kind

4 stalls lo jinki kinds 2, 2, 1, 1 hain aur k = 2. Lane 1-2 sirf kind 2 wala region banati hai. Lane 3-4 sirf kind 1 wala. Lane 2-3 unhe jodti hai, aur ab set {1, 2} hai. Jawab 3.

**Kyun ye example?** Ek hi kind wale regions dikhate hain ki region ka size kinds ke baare me kuch nahi batata.

### Brute force

Har lane ke baad saare regions dobara dhoondo aur kinds gino. 40000 lanes par ye ek billion se zyada steps hain.

### Optimal

Union-find batata hai ki har stall kis region me hai. Har root ko uski kinds ka set do. Jab lane do alag regions jode, chhota set bade me daalo. Kind har baar kam se kam doguna bade set me jaati hai, to zyada se zyada karib 16 baar hilti hai. Pehli lane jisse k size ka set bane, wahi jawab hai.

## Code likho

Input padho, `firstLane` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-lanes-first-full-menu-wal-run]]

Time complexity O((n log n + m) · α(n)) hai aur extra space O(n) hai.

Aam galti: dono kinds ki ginti jod dena, ya bade set ko chhote me copy karna, jo quadratic ban jaata hai.

**Chhota bade me milao, to kul kaam n log n ke aas paas rehta hai.**
