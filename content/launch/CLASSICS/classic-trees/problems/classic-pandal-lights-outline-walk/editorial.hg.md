## Samasya

**Tree ki outline ke lamps likho, har node ek baar.**

```text
Input   Output
7       5 3 1 2 9 8
5 2 3
3 4 5
8 0 6
1 0 0
4 7 0
9 0 0
2 0 0
```

Top 5 hai. Left edge me sirf 3 hai, kyunki uska agla node leaf hai. Leaves left se right 1, 2 aur 9 hain. Right edge me sirf 8 hai, kyunki uske neeche leaf hai.

## Samasya samjho

- Node `1` top hai aur `0` matlab child nahi.
- Left aur right edge leaf se pehle ruk jaate hain.
- Right edge neeche se upar likha jaata hai.

> **Note:** Leaves sirf ek hi hisse me aate hain. Isliye koi node do baar nahi aata.

## Hal tak pahuncho

### Example 1: edge jo direction badalta hai

Ek top lo jiska left child A hai, A ka sirf right child B hai, aur B leaf hai. Left edge A se shuru hota hai, phir right me B par jaata hai. B leaf hai, to edge ruk jaata hai. Leaves me sirf B hai. Jawab top, A, B hai.

**Kyun ye example?** Isse dikhta hai ki apni side ka child na ho to edge doosre child par jaata hai, aur aakhri leaf do baar nahi aata.

### Brute force

Poore tree ki ek walk do flags le kar chal sakti hai, "left edge par" aur "right edge par", aur har node ko teen lists me se ek me daal deti hai. Ye sahi aur linear hai, par flags ke niyam me galti aasaan hai.

### Optimal

Chaaron hisse ek ek karke solve karo. Left child se neeche chalo, pehle left chuno. Leaves apne stack se jama karo, right ko left se pehle push karo. Right child se neeche chalo, pehle right chuno, values alag rakho aur ulta jodo. Har node ek hi baar dekha jaata hai, to time O(n) hai, aur bahut gehre tree par bhi recursion nahi chahiye.

## Code likho

Input padho, `treeOutline` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-pandal-lights-outline-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: leaf ko edge ka hissa maan lena, to wo do baar print hota hai.

**Outline ko aise hisson me kaato jo aapas me overlap na karein.**
