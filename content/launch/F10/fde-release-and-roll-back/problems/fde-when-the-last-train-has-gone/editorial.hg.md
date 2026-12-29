## Samasya

**Wo pehla pal dhoondho jab poora update customer ki kisi ek raat mein sama jaaye.**

```text
Input
2
{"now": "2026-12-29T14:00", "minutes": 90, "metro": {"ahead": 330, "nights": {"mon": ["23:50", "04:40"], "tue": ["23:50", "04:40"], "wed": ["23:50", "04:40"]}, "no_work": []}}
{"now": "2026-12-29T18:40", "minutes": 90, "metro": {"ahead": 330, "nights": {"mon": ["23:50", "04:40"], "tue": ["23:50", "04:40"], "wed": ["23:50", "04:40"]}, "no_work": ["2026-12-29"]}}

Output
"2026-12-29T18:20"
"2026-12-30T18:20"
```

Case 1 mein wahan ki ghadi 19:30 dikhati hai. Mangalvaar ki window 23:50 par shuru hoti hai, aur 330 minute ghata kar wo 18:20 UTC hai.

## Samasya samjho

- Weekday aur blocked tareekh us din ki hai jab window **shuru** hoti hai, metro ki ghadi se.
- Jawab khud `now` bhi ho sakta hai, raat ke beech mein.
- Window ko start ke baad bache hisse se parkha jaata hai, poori lambai se nahi.

> **Note:** Kai jagah saal mein do baar ghadi badalti hai. Tab time zone database use karo, ek fixed number nahi.

## Hal tak pahuncho

### Example 1: ek metro jo 9 ghante aage hai

`now` ravivaar ka 16:00 UTC hai, yaani wahan somvaar ka 01:00. Ravivaar ki window 23:30 se 04:00 hai, aur update ko 60 minute chahiye. 23:30 aur 01:00 mein baad wala 01:00 hai, wo 02:00 par khatam hota hai, aur jawab 16:00 UTC hai.

**Kyun ye example?** Sirf kal ki window kaam aati hai, aur akeli aaj ki tareekh use chhod deti.

### Brute force

Teen mahine ki saari windows likho aur `now` aur har shuruaat ko sabke saath aazmao. Sahi hai, par karib 90 windows ko 90 shuruaaton se milana padta hai.

### Optimal

`now` ko metro ki ghadi mein le jao. Uski tareekhon par kal se chalo. Blocked tareekhein aur bina window ke din chhodo, zaroorat ho to ant ko agle din le jao, aur `now` aur shuruaat mein se baad wale par start karo. Jo pehla time par khatam ho wahi jawab hai, UTC mein wapas badla hua.

## Code likho

Input padho, `next_start` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for d days looked at, about 80 at most hai aur extra space O(1) hai.

Aam galti: `no_work` ki tareekh ko UTC ki tareekh se milana. Aadhi raat ke baad wali windows mein dono tareekhein alag hoti hain.

**Customer ki ghadi mein socho, aur UTC mein sirf darwaaze par badlo.**
