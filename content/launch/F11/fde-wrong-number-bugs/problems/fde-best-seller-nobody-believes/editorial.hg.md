## Samasya

**Din ke items ko unki quantity ke kram mein rakho, jaise baker rakhta.**

```text
Input
1
{"top": 3, "rows": [{"item": "pav", "qty": "85"}, {"item": "khari", "qty": "40"}, {"item": "pav", "qty": " 10"}, {"item": "bun", "qty": "62"}, {"item": "rusk", "qty": "17"}]}

Output
[["pav", "95"], ["bun", "62"], ["khari", "40"]]
```

95, 62, 40 aur 17, saare totals do digit ke hain, isliye text ka kram aur number ka kram ek hi hai. Isiliye kam bikri ke din sahi lagte hain.

## Samasya samjho

- Ek item kai tills se aa sakta hai, isliye total saari rows ke baad hi pata chalta hai.
- Barabar totals naam ke kram mein aate hain.
- Zero se neeche wala total list mein rehta hai aur zero ke baad aata hai.

> **Note:** Yahi cheez sheets aur databases mein bhi hoti hai, jahan number text wale column mein rakha ho.

## Hal tak pahuncho

### Example 1: teen items wala itwaar

Totals hain bun 9, pav 1,100 aur rusk 85. Text ki tarah "9" "85" se upar hai, aur "85" "1,100" se upar, isliye message bun se shuru hota hai. Number ki tarah kram hai pav, rusk, bun.

**Kyun ye example?** Ye sabse chhota din hai jisme kram poora ulta ho jaata hai.

### Brute force

Saare items mein se sabse achha dhoondo, use nikaalo, aur phir se shuru karo jab tak list poori na ho. Kam items mein theek hai; zyada hon to wahi totals baar baar padhe jaate hain.

### Optimal

Dict mein poore numbers jodo. Naamon ko negative total se aur phir naam se sort karo: ek hi key dono niyam deti hai. List ko `top` par kaato, aur tabhi har total ko text banao.

## Code likho

Input padho, `best_sellers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + m log m) per case hai aur extra space O(m) hai.

Aam galti: Pehle text ki lambai se sort karna. Isse 98 aur 1,240 theek ho jaate hain, par phir minus wali chhah pieces ki wapsi, paanch bike hue pieces se upar aa jaati hai.

**Pehle numbers ka kram banao, aur padhne wale ke liye unhe sabse ant mein sajao.**
