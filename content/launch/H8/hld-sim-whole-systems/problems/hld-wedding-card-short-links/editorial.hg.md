## Samasya

**Aise servers, cache aur shards dhoondo jo sabse bhaari ghanta utha lein, saare links rakhein aur budget me rahein.**

```text
Input
2
{"day": [[6, 200, 5], [12, 3000, 40], [6, 6000, 20]], "hits": [[0, 0], [8, 70], [16, 85]], "server_units": 2000, "miss_units": 4, "shard_rps": 1000, "shard_gb": 200, "link_bytes": 500, "keep_days": 400, "server_price": 10, "gb_price": 5, "shard_price": 40, "budget": 300}
{"day": [[6, 200, 5], [12, 3000, 40], [6, 6000, 20]], "hits": [[0, 0], [8, 70], [16, 85]], "server_units": 2000, "miss_units": 4, "shard_rps": 1000, "shard_gb": 200, "link_bytes": 500, "keep_days": 400, "server_price": 10, "gb_price": 5, "shard_price": 40, "budget": 280}

Output
{"servers": 9, "cache_gb": 8, "shards": 4}
servers:ok shards:ok disk:ok cost:ok
null
no design
```

disk ko waise bhi 4 shards chahiye, isliye bada cache 40 zyada lekar sirf 2 servers bachata.

## Samasya samjho

- Servers aur shards din ke sabse bhaari hisse ke liye hote hain, disk poore din guna rakhe gaye dinon ke liye.
- Sabse bhaari hissa alag ho sakta hai: writes subah aur reads raat ko sabse zyada ho sakte hain.
- Cache hit shard ki ek request bachata hai aur server ka zyada tar kaam bhi.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design me wahi din chalata hai.

## Hal tak pahuncho

### Example 1: bada cache jo ek bhi shard nahi bachata

Maan lo disk ko 6 shards chahiye aur ek shard har second 800 requests le sakta hai. Chhota cache 4000 requests chhodta hai: 5 shards unhe utha lete, phir bhi 6 lene padte hain. Bada cache 1000 chhodta hai, aur tab bhi 6 hi lagte hain. Wo apna daam sirf servers par nikaal sakta hai.

**Kyun ye example?** Shards lene ki do wajah hain. Jab disk wali wajah badi ho, to kam requests se wahan kuch nahi bachta.

### Brute force

Poori ranges ke teen loop 30 lakh se zyada design banate hain, aur har ek poora din chalata hai.

### Optimal

Disk ke shards ek baar nikaalo, kyunki cache unhe nahi badalta. Phir table ki har row lo; do rows ke beech ka size mehenga hai aur zyada jawab nahi deta. Us row ke liye din ke sabse zyada units aur sabse zyada requests dhoondo. Ek bhaag se sabse kam servers milte hain, doosre se sabse kam shards, aur shards disk wale number se kam nahi ho sakte. Dono me se kuch bhi zyada lena sirf daam badhata hai, isliye sabse kam hi sahi hai. Har row ka poora daam milao, uska ek hissa nahi.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows of hits · parts of the day) hai aur extra space O(1) hai.

Aam galti: Cache ko sirf database dekh kar chunna. Hits servers bhi khaali karte hain, aur jahan miss mehenga ho wahan yahi badi bachat hai.

**Speed peak par shards maangti hai, storage saalon me; jo number bada ho utne kiraye par lo.**
