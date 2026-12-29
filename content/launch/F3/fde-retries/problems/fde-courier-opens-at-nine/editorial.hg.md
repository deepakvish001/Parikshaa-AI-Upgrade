## Samasya

**Courier ke hint ko, seconds mein ho ya date mein, rukne ke seconds mein badlo.**

```text
Input
3
{"headers": {"retry-after": "120", "date": "Mon, 28 Dec 2026 15:00:00 GMT"}, "now": 1798470000}
{"headers": {"retry-after": "Tue, 29 Dec 2026 09:00:00 GMT", "date": "Tue, 29 Dec 2026 08:59:20 GMT"}, "now": 1798534760}
{"headers": {"content-type": "application/json"}, "now": 1798534760}

Output
120
40
null
```

`"120"` pehle se seconds hai. Date jawab ki apni `date` se 40 second baad hai. Hint na ho to result `None` hai, jo `null` print hota hai.

## Samasya samjho

- Number ek doori hai, date ek pal hai: ghadi sirf pal ko chahiye.
- `0` aur `None` alag jawab hain: "abhi aao" aur "koi hint nahi".
- `GMT` ka matlab yahan UTC hai, dukaan kahin bhi ho.

> **Note:** `time.mktime` aur bina time zone wali date computer ka apna zone lete hain. UTC wale test server par ye sahi lagta hai; dukaan mein saadhe 5 ghante ka farq aata hai.

## Hal tak pahuncho

### Example 1: aadhi raat se theek pehle band desk

`date` 23:58:30 kehta hai aur `retry-after` agle din ka 00:00:00. Farq 90 second hai. Dukaan ki ghadi 23:51:30 dikhati hai aur 510 deti.

**Kyun ye example?** Dukaan 7 minute der se aati, jabki courier ne sab kuch bata diya tha.

### Brute force

Text ko tukdon mein kaato aur 1970 se din haath se gino, leap year ke saath. Chalta hai, par ye 20 lines hain jinhe kisi ko sambhalna padega, aur library ye pehle se karti hai.

### Optimal

Spaces hatao. Sirf digits bachein to unhe number bana kar return karo. Warna date ko UTC mein padho; fail ho to `None`. Courier ki `date` usi helper se padho, ya `now` lo, aur farq return karo, kam se kam 0.

## Code likho

Input padho, `wait_seconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per answer hai aur extra space O(1) hai.

Aam galti: Header par `int` chalana aur har error ko 0 bana dena. Tab jo hint padha na ja sake, wo program ko turant wapas bhejta hai, baar baar.

**Usi ki ghadi se gino jisne date likhi.**
