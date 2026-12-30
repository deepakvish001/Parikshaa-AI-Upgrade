## Samasya

**Aise resizers, sizes, hot days aur CDN days dhoondo ki queue chhoti rahe, views jaldi khulein aur budget me rahein.**

```text
Input
2
{"uploads": [2000, 10000, 4000], "copies_hour": 2000, "wait_hours": 1, "table": [[100, 400], [160, 250], [250, 160], [400, 120]], "views": [200, 80, 20, 10], "cdn_percent": 80, "origin_gb": 40, "fast_percent": 90, "resizer_price": 100, "hot_price": 60, "cold_price": 10, "cdn_price": 20, "fetch_price": 30, "budget": 1550}
{"uploads": [2000, 10000, 4000], "copies_hour": 2000, "wait_hours": 1, "table": [[100, 400], [160, 250], [250, 160], [400, 120]], "views": [200, 80, 20, 10], "cdn_percent": 80, "origin_gb": 40, "fast_percent": 90, "resizer_price": 100, "hot_price": 60, "cold_price": 10, "cdn_price": 20, "fetch_price": 30, "budget": 1500}

Output
{"resizers": 8, "sizes": 3, "hot_days": 2, "cdn_days": 0}
queue:ok origin:ok fast:ok cost:ok
null
no design
```

3 sizes se view itna chhota ho jaata hai ki CDN ki zaroorat nahi padti, aur yahan resizers saste hain.

## Samasya samjho

- Resizers uploads aur sizes ki ginti par nirbhar hain, dinon par kabhi nahi.
- Sizes ki ginti sab kuch chhooti hai: kaam, store ki jagah, aur har view ke bytes.
- CDN aur hot store dono views ko cold store se door rakhte hain, alag daam par.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design me wahi event chalata hai.

## Hal tak pahuncho

### Example 1: kya ek size aur banana faayde ka hai

Maan lo doosre size ke liye 100 wale 4 resizers aur chahiye, aur view 400 KB se 250 KB ho jaata hai. 200 hazaar views par 30 GB kam jaate hain. 20 har GB par 600 bachte hain, resizers ke 400 se zyada. 100 hazaar views par 300 bachte hain, to faayda nahi.

**Kyun ye example?** Wahi faisla zyada dekhe gaye event ke liye sahi aur shaant event ke liye galat hai, isliye sizes ki koi tay ginti nahi jeet sakti.

### Brute force

Ranges ke saare design 300 × 4 × 15 × 15 hain, yaani ek case ke liye 270,000 simulations.

### Optimal

Pehle sizes tay karo. Tab sabse kam resizers sirf queue se nikalte hain: zyada resizers use hamesha chhota karte hain, isliye binary search number de deti hai. Bacha hot days aur CDN days ka joda, zyada se zyada 225 jode. Sab dekho, kyunki CDN ka ek din badhane se hot ka ek din kam karna sahi ho sakta hai. Jo jode `origin` ya `fast` todte hain unhe chhodo, baaki ka daam nikaalo, aur saare 4 sizes me se sabse sasta rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sizes · (D · D · D + hours · log resizers)) hai aur extra space O(D) hai.

Aam galti: Resizers aur store ke liye sabse sasti sizes ki ginti chunna aur traffic baad me dekhna. Tab tak bade views CDN ko zaroori bana chuke hote hain.

**Kaam har photo par ek baar lagta hai, bytes har view par, isliye sizes chunne se pehle views gino.**
