## Samasya

**Aise servers, cache aur replicas dhoondo jo peak utha lein, jaldi jawab dein aur budget me rahein.**

```text
Input
2
{"reads": 6000, "writes": 100, "server_rps": 1000, "db_rps": 1000, "db_ms": 10, "limit_ms": 12, "hits": [[0, 0], [4, 60], [8, 80], [16, 90]], "server_price": 10, "gb_price": 5, "replica_price": 60, "budget": 260}
{"reads": 6000, "writes": 100, "server_rps": 1000, "db_rps": 1000, "db_ms": 10, "limit_ms": 12, "hits": [[0, 0], [4, 60], [8, 80], [16, 90]], "server_price": 10, "gb_price": 5, "replica_price": 60, "budget": 150}

Output
{"servers": 9, "cache_gb": 16, "replicas": 0}
servers:ok database:ok read_time:ok cost:ok
null
no design
```

16 GB ke cache ke baad primary ke paas sirf 600 reads bachte hain, aur ye cache yahan kisi bhi replica se sasta hai.

## Samasya samjho

- App servers har request dekhte hain, peeche cache kuch bhi kare.
- Cache database se reads hata deta hai. Replicas bache hue ko baant leti hain.
- 80% par chalti replica chalegi, par uske jawab khaali machine se paanch guna dheeme hote hain.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design me wahi traffic bhejta hai.

## Hal tak pahuncho

### Example 1: replica par reads ki jagah

Maan lo ek database machine har second 2000 leti hai aur 500 writes hain. 80% par wo 1600 utha sakti hai, yaani reads ke liye 1100 bache. 5000 reads ke liye 5 replicas chahiye. Writes na hote to 4 kaafi thi.

**Kyun ye example?** Writes ka hissa har copy par phir se chukana padta hai. Ise bhoole to design me ek replica kam padegi.

### Brute force

Teeno ranges ke loop 1 crore 30 lakh se zyada design banate hain, aur har ek ko chalana padta hai.

### Optimal

Teeno faisle alag karo. Servers sirf load par nirbhar hain, isliye ek bhaag se nikal aate hain. Cache ke liye sirf table ke sizes maayne rakhte hain, zyada se zyada 8. Har size ke liye replicas 0 se ginte jao aur pehli jo tike wahin ruko: aage sirf daam badhega. Ye zyada se zyada 8 guna 51 design hain, aur unme sabse saste ko budget se milate hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows of hits · replicas) hai aur extra space O(1) hai.

Aam galti: Ek baar me ek hi zaroorat dekh kar size tay karna. Design load utha sakta hai aur phir bhi dheema ho sakta hai, kyunki 79% busy machine har read ko intezaar karwati hai.

**Cache reads hata deta hai, replica unhe sirf baantti hai, aur writes har copy par chukane padte hain.**
