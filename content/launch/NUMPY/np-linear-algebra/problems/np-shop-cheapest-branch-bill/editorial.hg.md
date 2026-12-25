## Samasya

**Har list ke liye kaunsi branch sabse sasti hai, aur wahan kitna lagta hai?**

```text
Input   Output
1       1 2
2 2 2   3 4
1 0
0 1
3 9
9 4
```

Pehle customer ke bill `3 9` hain aur doosre ke `9 4`. Har row mein sabse chhota branch `1` aur branch `2` mein hai.

## Samasya samjho

- `qty` ki rows customers hain; `price` ke columns branches.
- Items dono mein common size hain: `qty` ke columns, `price` ki rows.

> **Note:** `argmin` pehli sabse chhoti position deta hai, jo maanga gaya tie rule hai.

## Hal tak pahuncho

### Example 1: do items, do branches

Ek list mein item A ke `2` aur item B ke `3` hain. Branch 1 ke daam `10` aur `4` hain, branch 2 ke `7` aur `6`. Bill `2*10 + 3*4 = 32` aur `2*7 + 3*6 = 32` hain. Dono barabar, to jawab branch `1`, bill `32`.

**Kyun ye example?** isme product ka ek cell aur tie dono dikhte hain.

### Brute force

Teen loops: customer, branch, item. In sizes par har case mein zyada se zyada 8000 guna hain, par Python mein har ek dheema hai.

### Optimal

Customer `i` ka branch `k` par bill `j` par `qty[i][j] * price[j][k]` ka jod hai. Yahi matrix product ka `(i, k)` cell hai, to `qty @ price` (ya `np.dot`) poori `(c, s)` table bana deta hai. `argmin(axis=1)` har row ki branches par chalta hai; branches ek se numbered hain isliye `1` jodo. `min(axis=1)` bill deta hai. `*` mat lagao, wo item se item guna karta hai aur jodta nahi.

## Code likho

Input padho, `cheapest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c * p * s) hai aur extra space O(c * s) hai.

Aam galti: `axis=0` par minimum lena, jo har branch ke liye sabse sasta customer chunta hai.

**Do tables ka ek size common ho aur guna ka jod chahiye, to `@` lagao.**
