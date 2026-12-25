## Samasya

**Games ko kam se kam dinon me baanto, har player ka din me ek game aur din me zyada se zyada k games.**

```text
Input     Output
3 2 5 2   3
1 1       2 1 2 3 1
2 1
2 2
3 2
1 2
```

Wardha ke player 2 ke 3 games hain, isliye 3 din chahiye. Plan 2 1 2 3 1 me har din zyada se zyada 2 games hain.

## Samasya samjho

- `g` games wale player ko `g` din chahiye.
- `k` boards ko kam se kam `m / k` din chahiye, upar round karke.
- Dono me se bada number `d` hamesha mil jaata hai.

> **Note:** Unhi do players ke games alag alag games hain aur unhe alag din chahiye.

## Hal tak pahuncho

### Example 1: ek bheed wala din

k = 2 lo, din 1 par games 1-1, 2-2, 3-3 aur din 2 par 1-2. Dono din milkar path 1-1, 1-2, 2-2 aur akela game 3-3 banate hain. Dono me din 1 ka ek game zyada hai. Sirf 3-3 ka din badlo: ab har din 2 games hain.

**Kyun ye example?** Isse dikhta hai ki poora path bina takraav ke din badal leta hai.

### Brute force

Har game ke liye har din try karo. 30 games bhi bahut zyada hain.

### Optimal

Games ko ek ek karke `d` dinon par rakho. Maano din `p` pehle player ka free hai aur din `q` doosre ka. Doosre player se din `p` aur `q` ke games par chalo aur is path par dono din badal do. Path par clubs baari baari aate hain, isliye wo pehle player par kabhi khatam nahi hota. Ab din `p` dono ka free hai. Ant me kisi din `k` se zyada games ho sakte hain. Tab kisi aur din `k` se kam hain, kyunki `m ≤ k · d`. In do dinon ke games paths aur rings banate hain. Rings aur even paths me dono dinon ke games barabar hain, isliye kisi odd path me bheed wale din ka ek game zyada hai. Use badlo, aur dohrao.

## Code likho

Input padho, `planDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-clubs-few-boards-fewest-da-run]]

Time complexity O(m · (a + b) + d · (a + m)) in practice, d is the number of days hai aur extra space O((a + b) · d + m) hai.

Aam galti: bheed wale din ko do me kaatna. Aadhe khaali din judte jaate hain.

**Path par do rang hamesha badle ja sakte hain: pehle jagah banane ke liye, phir din barabar karne ke liye.**
