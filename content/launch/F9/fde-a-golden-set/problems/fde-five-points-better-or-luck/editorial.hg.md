## Samasya

**Nikalo ki diye gaye size ka badlaav kitne sawaal dikhate hain, test ke do tareekon ke liye, aur aaj ke sawaal kitna badlaav dikha sakte hain.**

```text
Input
1
{"points": 5, "pilot": [{"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": false, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}, {"kind": "pest", "old": true, "new": true}]}

Output
[{"apart": 1024, "have": 8, "kind": "all", "same": 640, "sees": 45}, {"apart": 1024, "have": 8, "kind": "pest", "same": 640, "sees": 45}]
```

Purana version 8 mein se ek chookta hai, isliye p 0.8 hai aur alag test mein har version ko 1024 sawaal chahiye. Dono ek row mein alag hain, aur wahi sawaal hon to 640 kaafi hain. 8 sawaalon par `sees` 45 hai.

## Samasya samjho

- `apart` ek version ke sawaal ginta hai, isliye kaam us number ka do guna hai.
- `same` dono taraf ki alag rows dekhta hai, behtar bhi aur kharaab bhi.
- Har kind ki apni zaroorat hai: jo set poora milakar kaafi bada hai wo seed ke baare mein shayad kuch na dikhaye.

> **Note:** Ye numbers maante hain ki pilot asli istemaal jaisa hai. Funder ko ye plan karne ka size batate hain, waada nahi.

## Hal tak pahuncho

### Example 1: 98 rows, dono versions 9 par alag

s hai 10 / 100. 5 point ke liye 8 guna 0.1 hai 0.8, aur 0.0025 se divide karke 320. 10 point ke liye 80, jo 98 rows mein aa jaata hai. Sabse chhota dikhne wala badlaav 10 point hai, kyunki 9 point ko 99 chahiye.

**Kyun ye example?** Ek sawaal aur hota to 9 point dikhte, isliye kinaara haath se jaanchna aasan hai.

### Brute force

Exact fractions rakho aur sabse chhota n double aur aadha karke dhoondho. Sahi hai aur algebra nahi chahiye, bas steps zyada hain.

### Optimal

Rule ko multiply karke khol do. Poori ginti ke saath `same` hai alag rows ki badhi hui ginti ka 80000 guna, `(m + 2) * points * points` se divide, upar round, aur `apart` isi tarah pass aur fail se banta hai. Har group mein ek baar gino, aur `sees` ke liye 1 se upar points try karo.

## Code likho

Input padho, `enough` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Do averages ke fark ko kismat ka naap maan lena. Das jawab jeete aur das haare to fark 0 hai, phir bhi wo bees rows kismat ki hain.

**Pehle poocho ki set kitna badlaav dikha bhi sakta hai, uske baad hi scores padho.**
