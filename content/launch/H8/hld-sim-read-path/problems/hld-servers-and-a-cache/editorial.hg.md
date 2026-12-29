## Samasya

**Servers aur cache ka size aisa chuno ki misses database ki limit ke andar rahein aur bill budget me ho.**

```text
Input
2
{"shelves": [[10000, 1200], [40000, 600], [150000, 200]], "titles_per_gb": 10000, "hit_ms": 1, "miss_ms": 20, "db_limit": 500, "server_price": 40, "gb_price": 60, "budget": 385}
{"shelves": [[10000, 1200], [40000, 600], [150000, 200]], "titles_per_gb": 10000, "hit_ms": 1, "miss_ms": 20, "db_limit": 500, "server_price": 40, "gb_price": 60, "budget": 375}

Output
{"servers": 5, "cache_gb": 3}
servers:ok database:ok cost:ok
null
no design
```

Memory mehengi hai to 3 GB database ke liye bas kaafi hai, aur baaki kaam 5 servers karte hain.

## Samasya samjho

- Pehle GB me wo titles aate hain jo sab kholte hain. Baad ke GB me wo jinhe kam log poochte hain.
- Database sirf misses dekhta hai. App servers badhane se use kuch nahi milta.
- Ek miss app server ke liye bhi bahut zyada kaam hai, kyunki page banana padta hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhara design chalata hai.

## Hal tak pahuncho

### Example 1: ek GB banaam ek server

Maan lo ek server ek second me 700 ms kaam kar sakta hai, hit 1 ms leta hai aur miss 11 ms. Ek aur GB 140 misses ko hits bana deta hai. Bachat 140 guna 10, yaani 1400 ms: poore 2 servers. Agar ek GB 2 servers se sasta hai to le lo, chahe database uske bina bhi theek tha.

**Kyun ye example?** Isse dono daam ek hi taraazu par aa jaate hain: ek GB kitne servers bachata hai?

### Brute force

Saari jodiyan 200 guna 257 hain, 51000 se zyada design, aur har ek simulator me chalana padta hai. 10 cases ke liye ye dheema hai.

### Optimal

Ek number ko aage chalne do. 0 se 256 tak har cache size ke liye simulator misses aur kaam bata deta hai. Misses limit se upar hon to wo size chhod do. Warna ek bhaag, upar round karke, 70% par sabse kam servers deta hai. Sabse sasti jodi rakho, aur ant me use budget se milao. Jaldi mat ruko: bill ek GB se badh kar phir gir sakta hai, jab poora ek server hat jaaye.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(gb · shelves) hai aur extra space O(1) hai.

Aam galti: Cache ko sirf database ke hisaab se tay karna, aur servers uske baad. Har kadam sahi hai, par jod mehenga hai.

**Cache database ko bachata hai aur servers ka kaam bhi ghatata hai, isliye har GB ko dono ke saath tolo.**
