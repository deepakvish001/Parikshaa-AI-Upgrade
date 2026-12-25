## Samasya

**Har board jodi ke liye batao ki pehle se doosre tak pahunch sakte hain ya nahi.**

```text
Input   Output
5 4 5   10100
1 2
2 4
3 4
4 5
1 5
3 2
2 2
5 1
4 3
```

1 se teer 2, 4 aur 5 tak le jaate hain. Board 3 sirf 4 aur 5 tak jaata hai. To jawab 1, 0, 1, 0, 0 hain.

## Samasya samjho

- Teer sirf bade number ki taraf hain, to number kram hi topological order hai.
- Board khud tak pahunchta hai.
- Memory limit har board jodi ke liye ek bit nahi rakhne deti.

> **Note:** Bits boards ke bajaye sawaalon ko dikha sakte hain.

## Hal tak pahuncho

### Example 1: ek fork aur ek join

Teer 1-2, 1-3, 2-4 aur 3-4 lo, sawaal (1, 4), (2, 3) aur (3, 4). Bit 0 board 1 se, bit 1 board 2 se, bit 2 board 3 se shuru. Pass ke baad board 4 me teeno bits hain, aur board 3 me sirf bit 0 aur 2.

**Kyun ye example?** Sawaal (2, 3) ka jawab nahi hai, jabki dono board 1 aur 4 ke beech hain.

### Brute force

Har start se search karo. 40000 teeron par 30000 searches karib ek billion steps hain.

### Optimal

Sawaalon ko 2048 ke groups me todo. Group ke sawaal j ko uske start board par bit j do. Boards ko badhte kram me dekho aur har board ke bits uske teeron wale boards me OR karo. Phir end board par bit j padho. Har group ek pass leta hai, aur har board par sirf 256 bytes.

## Code likho

Input padho, `canWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:market-arrow-boards-can-you-wa-run]]

Time complexity O((n + m) · q / 64) hai aur extra space O(n + m + 32 · n) hai.

Aam galti: agle group se pehle bits saaf karna bhoolna, jisse purane start jhoothe haan ban jaate hain.

**Saare pairs ki table badi ho to sirf poochhe gaye bits le chalo.**
