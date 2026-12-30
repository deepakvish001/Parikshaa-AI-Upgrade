## Samasya

**Machine ka size, replicas ki ginti aur cache chuno jo milkar peak ko budget me utha lein.**

```text
Input
2
{"pages": 1000, "searches": 50, "writes": 200, "search_units": 10, "write_units": 5, "db_ms": 5, "limit_ms": 20, "apply_ms": 50, "lag_limit_ms": 200, "machines": [[1000, 30], [2000, 55], [4000, 140]], "hits": [[0, 0], [4, 60], [8, 80]], "gb_price": 5, "budget": 140}
{"pages": 1000, "searches": 50, "writes": 200, "search_units": 10, "write_units": 5, "db_ms": 5, "limit_ms": 20, "apply_ms": 50, "lag_limit_ms": 200, "machines": [[1000, 30], [2000, 55], [4000, 140]], "hits": [[0, 0], [4, 60], [8, 80]], "gb_price": 5, "budget": 120}

Output
{"size": 1, "replicas": 1, "cache_gb": 4}
database:ok read_time:ok lag:ok cost:ok
null
no design
```

Writes sabse chhoti machine bhar dete hain, isliye pehle size 1 aata hai; phir ek replica aur thoda cache size 2 se sasta hai.

## Samasya samjho

- Cache baar baar aane wale pages hata deta hai. Search har baar alag hota hai, isliye wo hamesha database tak jaata hai.
- Replica reads baantti hai aur writes dohraati hai.
- Badi machine har kaam me madad karti hai, par uska daam uski taakat se tez badhta hai.

> **Note:** Lag sirf writes se banta hai. Zyada replicas use kam nahi karti; badi machine karti hai.

## Hal tak pahuncho

### Example 1: kis kaam ke liye kaun si khareed

Maan lo writes 1500 units hain aur reads 3000. 2000 units wali machine par 75% me kisi copy me jagah nahi bachti, chahe kitni bhi kharido. 4000 units par ek copy 3000 kar sakti hai, yaani reads ke liye 1500 bache aur do copies kaafi hain.

**Kyun ye example?** Size hi tay karta hai ki replicas madad karengi ya nahi. Isliye use aakhir me nahi chun sakte.

### Brute force

512 tak ka har cache size, har machine aur har replica ginti ke saath, har case me 60000 se zyada design hain.

### Optimal

Pehle size pakdo, kyunki copy ki jagah aur copy ka daam dono wahi tay karta hai. `hits` ki do rows ke beech cache mehenga hota hai aur kuch zyada jawab nahi deta, isliye sirf rows ginni hain. Ek size aur ek row ke liye zyada replicas cost ke alawa koi zaroorat nahi bigaadti; pehli ginti jo tike wahi sabse sasti hai. Zyada se zyada 6 guna 8 guna 21 design bachte hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sizes · rows of hits · replicas) hai aur extra space O(1) hai.

Aam galti: Writes se bhari machine me replicas jodna. Har nayi copy bhi shuru se utni hi bhari hoti hai.

**Pehle poocho ki load kis cheez ka bana hai: dohraav ke liye cache, reads ke liye copies, writes ke liye badi machine.**
