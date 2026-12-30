## Samasya

**Har region ke liye CDN ka hissa aur ghar par servers chuno, taaki dono tarah ke shrotaon ko samay par mile, budget ke andar.**

```text
Input
2
{"near": {"rps": 800, "origin_ms": 40, "edge_ms": 10, "cdn_price": 60}, "far": {"rps": 200, "origin_ms": 260, "edge_ms": 30, "cdn_price": 300}, "hit_percent": 90, "server_rps": 300, "serve_ms": 30, "near_limit_ms": 120, "far_limit_ms": 150, "server_price": 40, "budget": 130}
{"near": {"rps": 800, "origin_ms": 40, "edge_ms": 10, "cdn_price": 200}, "far": {"rps": 200, "origin_ms": 260, "edge_ms": 30, "cdn_price": 300}, "hit_percent": 90, "server_rps": 300, "serve_ms": 30, "near_limit_ms": 120, "far_limit_ms": 150, "server_price": 40, "budget": 222}

Output
{"near_cdn": 10, "far_cdn": 7, "servers": 1}
origin:ok near_time:ok far_time:ok cost:ok
{"near_cdn": 3, "far_cdn": 9, "servers": 3}
origin:ok near_time:ok far_time:ok cost:ok
```

Near ka daam kam ho to saara near traffic CDN par jaata hai aur 1 server kaafi hai. Mehenga ho to 3 servers jeette hain.

## Samasya samjho

- Doori ko servers se nahi khareeda ja sakta. Raasta sirf edge chhota karta hai.
- Jo request edge par nahi milti wo dono raaste chalti hai aur origin par load bhi daalti hai.
- Near ho ya far, koi bhi hissa `busy` ghatata hai, aur isliye sabka intezaar.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhara design chalata hai.

## Hal tak pahuncho

### Example 1: ek hi CDN khareedne ki do wajah

Maan lo ek server har second 350 requests le sakta hai aur 70 ka hai. CDN 90% edge par dhoondh leta hai. Har second 1000 near requests usse bhejo to origin se 900 hat jaati hain, jo lagbhag 2.6 servers yaani 180 ke barabar hai. CDN unke 150 maange to use lo, chahe near log kabhi dheeme the hi nahi. 250 maange to unhe ghar par rakho.

**Kyun ye example?** Near traffic daam ka sawaal hai, far traffic pehle samay ka.

### Brute force

Saare design 121 guna 200 hain, yaani har case me 24200, aur har ek ko chalana padta hai.

### Optimal

Hisson ki sirf 121 jodiyan hain, isliye sab lo. Ek jodi ke liye zyada servers load ya samay ko kabhi kharab nahi karte, isliye 1 se 200 ki range ko aadha karte hue sabse kam servers dhoondo jo tikein. Ye simulator ke lagbhag 9 run hain. Sabse chhota bill rakho. Regions ko ek ke baad ek tay mat karo: bada far hissa origin ko bhi khaali karta hai, aur ho sakta hai wo server bacha de jiska daam near log dete.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(121 · log servers) hai aur extra space O(1) hai.

Aam galti: Saare shrotaon ka ek ausat. Ghar ke 800 tez log videsh ke 200 dheeme logon ko chhupa dete hain.

**Jahan log door hain wahan edge doori ke liye khareedo, aur load ke liye sirf wahan jahan wo servers se sasta ho.**
