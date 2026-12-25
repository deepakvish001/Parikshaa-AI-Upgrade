## Samasya

**Upar baayein se neeche daayein tak zyada se zyada t moves ke raaste par sabse zyada pearls batao.**

```text
Input   Output
2 2 3   12
15
92
```

2 moves ke do raaste hain, 5 se ya 9 se. 9 wala 12 deta hai, aur teesre move ki zaroorat nahi.

## Samasya samjho

- Raasta ek cell do baar use nahi kar sakta.
- Moves chaaron directions me ja sakte hain.
- Boat par pehli baar pahunchte hi raasta ruk jaata hai.

> **Note:** Grid me zyada se zyada 25 cells hain, isliye raaste ek ek karke try karna theek hai.

## Hal tak pahuncho

### Example 1: chhoti reef par ek chakkar

Rows 19 aur 99 lo, aur sabse chhote raaste se 1 move zyada. Start se right phir neeche 1 + 9 + 9 = 19 deta hai. Neeche phir right bhi 1 + 9 + 9 = 19 deta hai. 2 by 2 reef me bina dohraye isse lamba raasta nahi banta, to jawab 19 hai.

**Kyun ye example?** Isse dikhta hai ki do raaste barabar ho sakte hain aur bacha hua move hamesha kaam nahi aata.

### Brute force

Har raaste ko ek ek move badhao aur sabko store karo. Isme poori search dohrai jaati hai aur memory me bahut saare raaste rehte hain.

### Optimal

Depth first search karo: cell me aao, pearls jodo, aur agar boat hai to best update karo. Warna mark karo, chaar free padosi try karo, aur wapas aate waqt mark hata do. Padosi me jaane se pehle dekho ki boat tak ki doori bache moves se zyada to nahi.

## Code likho

Input padho, `mostPearls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pearl-diver-reef-route-run]]

Time complexity O(3^t), at most the number of simple routes in a 5 by 5 grid hai aur extra space O(r · c) hai.

Aam galti: cell ka mark hatana bhool jaana. Tab baad ke raaste use used samajhte hain aur best jawab chhoot jaata hai.

**Chuno, aage dhoondo, wapas lo: yahi teen lines zyadatar chhote search problems hal karti hain.**
