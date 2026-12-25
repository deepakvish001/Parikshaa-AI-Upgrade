## Samasya

**Pehle `k` padosi pairs kaunse hain jo `limit` se zyada chadhte hain, aur unhe dhundne ko kam se kam kitni readings chahiye?**

```text
Input            Output
6 2 2            2 4
1 5 6 10 20 30   1 5
                 6 10
```

Chadhaiyan (1, 5) aur (6, 10) hain. Doosri ke liye reading 10 chahiye, jo chauthi hai, isliye 20 aur 30 kabhi nahi li jaati.

## Samasya samjho

- Pehli line ka doosra number batata hai ki trolley se kitni values nikli.
- `limit` ke barabar chadhai tez nahi hai.
- `k` se kam chadhaiyan hon to poori stream padhi jaati hai.

> **Note:** saari readings ki list sahi chadhaiyan deti hai par ginti galat.

## Hal tak pahuncho

### Example 1: beech mein rukna

`limit = 1`, `k = 1` aur readings `4 4 8 2` lo. Pehla pair (4, 4) nahi chadhta. Agli reading (4, 8) deti hai, jo 4 chadhta hai. Yahi ek chadhai chahiye thi, teen readings ke baad; 2 trolley par hi rehta hai.

**Kyun ye example?** isse dikhta hai ki answer poora karne wale pair ke turant baad rukna hai.

### Brute force

Sab kuch list mein padho aur `h[i]` ko `h[i - 1]` se compare karo. Chadhaiyan sahi aati hain aur cost linear hai, par doosri reading par answer tay ho jaaye tab bhi `100000` tak readings ka paisa lagta hai.

### Optimal

`pairs` ek hi value rakhta hai, pichli reading, aur har yield hone wale pair ke liye ek aur leta hai. `for previous in stream` khaali stream aur akeli reading ko bina alag case ke sambhaal leta hai. Generator expression tez pairs rakhta hai, aur `islice(climbs, k)` theek `k` maangta hai: aakhri ke baad dobara nahi maangta, aur `k = 0` par kabhi nahi maangta.

## Code likho

Input padho, `first_climbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: `for` loop mein jama karna aur agle turn ke upar `len(found) == k` check karna, tab tak ek aur reading li ja chuki hoti hai.

**Laziness tabhi bachti hai jab source se result tak har step lazy ho.**
