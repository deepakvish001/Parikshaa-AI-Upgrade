## Samasya

**Audiobook library ko aise badlo ki paanch guna sunne wale zyada se zyada dogune bill me aa jaayein.**

```text
Input
2
{"listeners": 800, "kbps": 64, "sitting_s": 600, "server_rps": 500, "save_rps": 200, "file_mbps": 100, "line_kbps": 800, "near_ms": 50, "far_ms": 650, "start_ms": 1200, "hits": [[0, 0], [10, 50], [20, 75]], "server_price": 10, "shard_price": 40, "file_price": 50, "gb_price": 6, "fixed": 20, "bill": 160, "today": {"chunk_s": 5, "edge_gb": 0, "servers": 1, "shards": 2, "file_servers": 1}}
{"listeners": 800, "kbps": 64, "sitting_s": 600, "server_rps": 500, "save_rps": 200, "file_mbps": 100, "line_kbps": 800, "near_ms": 50, "far_ms": 650, "start_ms": 1200, "hits": [[0, 0], [10, 50], [20, 75]], "server_price": 10, "shard_price": 40, "file_price": 50, "gb_price": 6, "fixed": 10, "bill": 150, "today": {"chunk_s": 5, "edge_gb": 0, "servers": 1, "shards": 2, "file_servers": 1}}

Output
{"chunk_s": 10, "edge_gb": 10, "servers": 2, "shards": 3, "file_servers": 2}
servers:ok shards:ok files:ok start:ok cost:ok
null
no design
```

Lambe chunks requests aadhi karte hain, aur chhota edge store wo start time wapas deta hai jo unme jaata hai.

## Samasya samjho

- `chunk_s` ek number hai aur asar chaar: requests, saves, phenka hua audio aur start time.
- Edge store file servers se audio hata deta hai aur start chhota karta hai.
- `fixed` ek hi baar lagta hai, traffic jo bhi ho. Isi wajah se doguna bill kaafi ho sakta hai.

> **Note:** `today` ka koi hissa rakhna zaroori nahi. Wo aisa shape dikhata hai jo chhoti library ke liye sahi tha.

## Hal tak pahuncho

### Example 1: bill ke do aadhe hisse

Maan lo aaj 6 shards aur 1 file server hai. Paanch guna matlab 30 shards aur 5 file servers. Teen guna lambe chunks shards ko wapas 10 par laate hain. Edge 80% audio bheje to ek hi file server kaafi hai.

**Kyun ye example?** Akela koi badlaav kaafi nahi. Har ek bill ka ek hissa chhota karta hai, aur lamba chunk tabhi chalta hai jab edge paas ho.

### Brute force

Paanch ranges ke loop 10^12 se zyada design banate hain.

### Optimal

Pehle joda chuno: chunk ki lambai aur edge ka size. 29 lambaiyan hain aur zyada se zyada 8 kaam ke sizes. Har jode ka start dekho. Phir servers aur shards requests se nikalte hain, aur file servers us audio se jo edge ke baad bachta hai, phenka hua hissa jod kar. Teeno upar round hote hain. Har ek sirf ek zaroorat ke kaam aata hai, isliye kam hamesha behtar hai aur koi doosre ki madad nahi kar sakta. Sabse sasta joda rakho.

## Code likho

Input padho, `redesign` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(chunk lengths · rows of hits) hai aur extra space O(1) hai.

Aam galti: Purane design ko paanch se guna karke phir discount dhoondna. Daam pehle ki tarah har sunne wale ke saath badhta hai; sirf naya shape badalta hai ki ek sunne wala kitne ka padta hai.

**Jab traffic paise se tez badhe, to ye badlo ki ek user kitne ka padta hai, ye nahi ki kitni machines kharidte ho.**
