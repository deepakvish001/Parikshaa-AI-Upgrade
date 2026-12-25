## Samasya

**Batao school ke rule se do houses me kaunsa upar hai.**

```text
Input         Output
4             RED
3 0 0 2 9 9   BLUE
2 4 0 2 1 5   RED
2 2 2 2 1 3   TIE
1 1 1 1 1 1
```

Din 1 Red gold se jeetta hai. Din 2 Blue total se jeetta hai, 8 aur 6. Din 3 Red silver se. Din 4 tie.

## Samasya samjho

- Gold sabse pehle aata hai, doosre house ke baaki medals kitne bhi hon.
- Total me teeno kism ke medals gine jaate hain.
- Bronze ko akele kabhi compare nahi karte.

> **Note:** Ye kram aam wale se alag hai, isliye doosra rule dhyan se padho.

## Hal tak pahuncho

### Example 1: barabar gold aur barabar total

Red ke 1 gold, 4 silver, 2 bronze hain. Blue ke 1 gold, 3 silver, 3 bronze. Gold dono ke 1. Total dono ke 7. Silver 4 aur 3, to Red aage hai.

**Kyun ye example?** Ye aakhri rule tak pahunchta hai, isliye har pichhla step sahi hona chahiye.

### Brute force

Har rule ke liye lambi `if` chain likho. Ye kaafi tez chalta hai, par lamba hai aur galti aasaan hai.

### Optimal

Har house teen numbers ki ek key ban jaata hai: gold, total, silver. Jahan pehli baar antar ho, wahan jiski key badi hai wo house aage hai. Kahin antar na ho to tie. Counts 10^9 tak hain to total 3·10^9 tak ja sakta hai, isliye use 64-bit type me rakho. Har din kuch hi steps lagte hain.

## Code likho

Input padho, `whoLeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-houses-medal-table-run]]

Time complexity O(1) for each day hai aur extra space O(1) hai.

Aam galti: total ko 32-bit `int` me jodna. Wo overflow hokar bade house ko negative bana deta hai.

**Tie breaks ki list ek key hai jise left se right compare karte hain.**
