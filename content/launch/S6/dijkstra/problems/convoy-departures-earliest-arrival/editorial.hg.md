## Samasya

**Jab har highway ka timetable ho, to truck city n par sabse jaldi kis minute pahunch sakta hai.**

```text
Input        Output
4 5          9
1 2 5 0 10
2 4 3 2 4
1 3 2 6 6
3 4 4 7 10
2 3 1 0 1
```

City 2 par minute 5 me pahunchte hain. City 4 ke convoy 2, 6, 10 par nikalte hain, to 6 wala lekar 9 par pahunchte hain. City 3 se 11 par pahunchte.

## Samasya samjho

- `f` pehla departure hai aur `p` do departures ke beech ka gap.
- City me rukna free hai aur hamesha allowed hai.
- Pahunchne ke minute par nikalne wala convoy pakda ja sakta hai.

> **Note:** City par jaldi pahunchne se aage kabhi nuksaan nahi hota, kyunki truck ruk sakta hai. Isi se Dijkstra sahi rehta hai.

## Hal tak pahuncho

### Example 1: ek minute se chhoota convoy

Kisi highway ka f 2 aur p 5 hai, to convoy 2, 7, 12 par nikalte hain. Minute 7 par aaya truck turant chalta hai. Minute 8 wala 12 tak rukta hai. 3 minute ke safar se wo 10 aur 15 par pahunchte hain.

**Kyun ye example?** Dono case me sirf ek minute ka farq hai, aur wahi rounding ko parakhta hai.

### Brute force

Saari highways se arrival behtar karo jab tak kuch badle. Lambi line me hazaaron rounds lagte hain.

### Optimal

Har city ka sabse jaldi arrival rakho aur us par min-heap. `now` agar `f` tak hai to departure `f` hai. Nahi to `f` plus `p` guna `(now - f)` bhaag `p`, upar round karke. `t` jodo aur aam tarah relax karo. Lambe route me times judte hain, to 64 bit numbers lo.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:convoy-departures-earliest-arr-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: neeche round karke ek period jodna, isse abhi nikal raha convoy chhoot jaata hai.

**Rukna allowed ho to timetable sirf edge ko naapne ka tareeka badalta hai.**
