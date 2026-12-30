## Samasya

**Har server ki memory ko workers aur article cache me baanto, aur utne hi servers lo jitne se vaade nibh jaayein.**

```text
Input
2
{"public": 2000, "members": 200, "ram_mb": 4096, "worker_mb": 128, "hits": [[0, 0], [512, 60], [1024, 80], [2048, 86], [3072, 88]], "hit_ms": 5, "miss_ms": 80, "member_ms": 200, "member_queries": 5, "db_limit": 1400, "member_limit_ms": 400, "server_price": 60, "budget": 430}
{"public": 2000, "members": 200, "ram_mb": 4096, "worker_mb": 128, "hits": [[0, 0], [512, 60], [1024, 80], [2048, 86], [3072, 88]], "hit_ms": 5, "miss_ms": 80, "member_ms": 200, "member_queries": 5, "db_limit": 1300, "member_limit_ms": 400, "server_price": 60, "budget": 550}

Output
{"servers": 7, "workers": 23}
memory:ok workers:ok database:ok member_time:ok cost:ok
{"servers": 9, "workers": 16}
memory:ok workers:ok database:ok member_time:ok cost:ok
```

23 workers ke baad itna cache bach jaata hai ki 80% hits milte hain. Database ki limit kam ho to workers kam aur 2 servers zyada lagte hain.

## Samasya samjho

- Cache kiya article kuch ms leta hai. Member page har baar apna poora samay leta hai.
- Database ki madad sirf khaali memory karti hai, ek aur server kabhi nahi.
- Member ka intezaar `busy` ke saath badhta hai, aur articles unhi workers ko busy karte hain.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhara design chalata hai.

## Hal tak pahuncho

### Example 1: ek worker zyada, cache thoda kam

Maan lo 10 workers ke baad bache cache se 90% hits milte hain, aur 11va worker jodne par sirf 80%. 1000 articles ke liye, hit 5 ms aur miss 85 ms ho, to kaam 13000 se 21000 ms ho jaata hai. Workers sirf 10% badhe, par kaam 60% se bhi zyada badh gaya.

**Kyun ye example?** Do cheezein jo alag alag achhi lagti hain, zyada workers aur zyada cache, ek hi memory khaati hain.

### Brute force

200 guna 64 yaani har case me 12800 design, aur har ek ko chalana bahut dheema hai.

### Optimal

Workers tay kar lo. Ab hits, queries aur kaam pata hain, aur database ya to tikta hai ya nahi. Sabse ooncha jaayaz `busy` 70% aur 1 - `member_ms` / `member_limit_ms` me se chhota wala hai. Kaam ko usse bhaag do, upar round karo, aur sabse kam servers mil gaye. Workers ki zyada se zyada 64 gintiyan hain, isliye har ek aazmao. Sirf sabse kam ya sabse zyada workers lekar mat ruko, kyunki hit rate ek saath kai percent girta hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(workers · rows of hits) hai aur extra space O(1) hai.

Aam galti: Ausat page dekhna. Hazaaron tez articles use achha dikhate hain jabki har member ruka rehta hai. Har kism ke page ko alag dekho.

**Saanjhe servers ko saare pages ke kaam se gino, aur dheemi kism ka intezaar akele jaancho.**
