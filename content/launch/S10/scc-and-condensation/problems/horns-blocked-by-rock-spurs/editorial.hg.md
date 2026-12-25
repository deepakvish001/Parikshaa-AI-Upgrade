## Samasya

**Gaon ki parties, wo gaon jinka sandesh sab tak pahunchta hai, aur sabse badi party nikaalo.**

```text
Input   Output
4 5     3 1 2
3 1
3 2
4 1
4 2
1 2
```

Gaon 2 se 1 tak pahunchte hain, aur 1 aur 2 se 3 aur 4 tak. Wapas kuch nahi aata, to teen parties aur ek herald hai.

## Samasya samjho

- List ka pair sirf ek direction hatata hai.
- Party chalte horns wale graph ka strongly connected component hai.
- Us graph me karib 2.5 billion edge ho sakte hain, jabki list me zyada se zyada 60000 pairs hain.

> **Note:** Ek pair dono directions me blocked ho sakta hai, to do parties ek doosre se bilkul kati ho sakti hain. Tab koi herald nahi hota.

## Hal tak pahuncho

### Example 1: ek taraf ki chain

3 gaon lo jinke blocked pairs 2 1, 3 1 aur 3 2 hain. Gaon 1 se 2 aur 3 tak jaata hai, aur 2 se 3 tak. Wapas kuch nahi jaata, to 3 parties aur 1 herald.

**Kyun ye example?** Ek taraf ki chain me sirf sabse upar wali party ke gaon herald hote hain.

### Brute force

Har gaon se search karo aur agle step ke liye har gaon try karo. Ye karib n³ steps hai, limit se bahut zyada.

### Optimal

Kosaraju ko bas ek cheez chahiye: ek unvisited neighbour. Unvisited numbers ko union-find me rakho jo visited ko phaand jaata hai. Har gaon yaad rakhta hai ki uska scan kahan ruka. Jo number wo dekhta hai wo ya to child banta hai ya blocked hai, to saare scans milkar karib n + m kharch karte hain. Doosra pass ulte pairs par, ulte finish order me chalta hai. Uska pehla tree aisi party hai jisme bahar se kuch nahi aata. Us se ek aur search batati hai ki wo sab gaon tak pahunchti hai ya nahi.

## Code likho

Input padho, `hornGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:horns-blocked-by-rock-spurs-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: gaon ko tabhi jodna jab dono ek doosre ko seedha sunein. Teen gaon ka chakkar bhi ek party hai.

**Jab missing edge kam hon, to unvisited set me dhoondho aur sirf skips ka kharch do.**
