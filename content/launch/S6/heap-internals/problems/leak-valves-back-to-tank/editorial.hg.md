## Samasya

**`k` par leak se point `1` wale tank tak ke points likho.**

```text
Input   Output
13      13 6 3 1
```

Point 13 ko point 6 se paani milta hai, point 6 ko point 3 se, aur point 3 ko tank se. To raasta 13, 6, 3, 1 hai.

## Samasya samjho

- Point ka number hi batata hai ki wo kahan hai, isliye pipes ki list nahi chahiye.
- List `k` se shuru hoti hai aur `1` par khatam.
- `k = 1` ho to list me sirf tank hai.

> **Note:** Point `p`, `2p` aur `2p + 1` ko paani deta hai. Ise ulta padho: in dono points ke upar `p` hai.

## Hal tak pahuncho

### Example 1: pehle daayan pipe, phir baayan pipe

k = 22 lo. 22 ka aadha 11 hai. 11 ka aadha, neeche round karke, 5 hai. 5 ka aadha 2, aur 2 ka aadha 1. List 22, 11, 5, 2, 1 hai. Paanch valve band hote hain.

**Kyun ye example?** Raaste me even aur odd dono number aate hain. Isse dikhta hai ki ek hi niyam, neeche round karke aadha, dono tarah ke pipe par chalta hai.

### Brute force

Doosra tareeka hai k ko binary me likhna aur har prefix ko number ki tarah padhna. Points wahi milte hain, par string ka kaam karna padta hai jisme galti aasaan hai.

### Optimal

`2p // 2` aur `(2p + 1) // 2` dono `p` hain, to `k` ke upar wala point `k // 2` hai. `k` ko list me jodo, aadha karo, aur jab tak wo kam se kam 1 hai tab tak dohrao. Ek arab points ke liye bhi sirf lagbhag 30 steps lagte hain.

## Code likho

Input padho, `valvePath` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:leak-valves-back-to-tank-run]]

Time complexity O(log k) hai aur extra space O(log k) hai.

Aam galti: `k > 1` par rukna, jisse tank chhoot jaata hai. Doosri galti `(k - 1) // 2` lagana hai, jo 0 se shuru numbering ka niyam hai.

**Complete binary tree me number hi links hain.**
