## Samasya

**Har cave ka meter rakho. Leak us waqt apne cave se jude saare caves me jodta hai.**

```text
Input   Output
4 9     7
1 1 2   9
3 1 5   0
1 2 3
2 1
3 3 2
4 2
3 1 4
4 1
4 4
```

Cave 2 ko tunnel 1 se 5 aur baad me tunnel 2 se 2 milta hai, to uska meter 7 dikhata hai. Cave 3 pehle leak ke baad juda, to uske paas sirf 2 hai.

## Samasya samjho

- Sirf wo tunnels ginti hain jo leak ke waqt khuli hain.
- Tunnel band karne se gas kam nahi hoti.
- Meters 5 · 10^13 tak jaate hain, isliye 64-bit numbers lo.

> **Note:** Saare events shuru me pata hain. Hum joins ka plan bana sakte hain.

## Hal tak pahuncho

### Example 1: ek join aur uska undo

Cave 1 me 10 gas hai aur wo root hai. Cave 2 me 3 hai. Hum 2 ko 1 ke neeche lagate hain aur 2 ka tag 3 - 10 = -7 karte hain, to uska meter abhi bhi -7 + 10 = 3 hai. 4 ka leak root ka tag 14 kar deta hai: meters 14 aur 7 hain. Undo me 2 ka tag -7 + 14 = 7 ho jaata hai.

**Kyun ye example?** Nayi gas dono caves tak pahunchi, aur cave 1 ki purani gas cave 2 tak nahi pahunchi.

### Brute force

Har leak par saare jude caves me jao. Ye karib `q · n`, yaani 10^9 steps tak hai.

### Optimal

Sirf leaks aur readings dekho; wahi time line hain. Tunnel is line ke ek stretch me khuli rehti hai. Is stretch ko binary tree ke `O(log q)` blocks me kaato. Tree me time ke order me chalo: block me jaate waqt uski tunnels join karo, aur nikalte waqt ye joins undo karo, aakhri wala pehle. DSU me union by size hai aur path compression nahi. Leak sirf root ka tag badalta hai. Reading root tak ke tags jodti hai.

## Code likho

Input padho, `gasReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gas-through-changing-tunnels-run]]

Time complexity O(n + q log q log n) hai aur extra space O(n + q log q) hai.

Aam galti: root ka tag ghataye bina group ko neeche laga dena. Tab naye caves ko purani gas mil jaati hai.

**Undo tab aasaan hai jab aakhri kaam pehle undo ho, aur time ka tree theek yahi order deta hai.**
