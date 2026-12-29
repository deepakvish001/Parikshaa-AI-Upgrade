## Samasya

**Wo sabse naya format chuno jis par service mein lagi koi machine na atke, aur batao naye formats ko kaun rok raha hai.**

```text
Input
1
{"server": [3, 4, 5, 6], "machines": [{"name": "TM-07", "seen": 0, "reads": [3, 4, 5, 6], "fallback": [3, 4, 5, 6]}, {"name": "TM-02", "seen": 1, "reads": [3, 4, 5], "fallback": null}, {"name": "TM-05", "seen": 0, "reads": [3, 4, 5], "fallback": [3, 4, 5]}], "away_days": 7}

Output
{"before_return": [], "held_back": [[6, ["TM-02", "TM-05"]]], "write": 5}
```

Do machines 6 nahi padhti, isliye 6 unki wajah se ruka hai. 5 har list mein hai, isliye server 5 likhta hai.

## Samasya samjho

- Pichhle software wali machine asal mein do machines hai, aur dono ko table padhna aana chahiye.
- `null` aur khaali list alag hain: fallback hai hi nahi, aur aisa fallback jo kuch nahi padhta.
- `held_back` agle visit ke kaam ki list hai.

> **Note:** Pehle har jagah naya reader lagao, naya writer uske baad. Tab badlaav kabhi bhi wapas liya ja sakta hai.

## Hal tak pahuncho

### Example 1: do machines wala ek chhota station

Server 7, 8 aur 9 likhta hai. `TM-1` 7, 8, 9 padhti hai aur 7, 8 par lautti hai. `TM-2` 7 aur 9 padhti hai. 9 ko `TM-1` rokti hai, 8 ko `TM-2`, aur 7 dono ke liye theek hai. Isliye `write` 7 hai.

**Kyun ye example?** 8 dono machines ke sabse bade format se chhota hai, phir bhi kaam nahi aata.

### Brute force

Saare sets ek saath kaato, bacha hua sabse bada lo, aur doosre round mein lists banao. Utna hi tez, par kaam do baar hota hai.

### Optimal

Sabse bade format se neeche chalo. Ginti wali un machines ki list banao jo use nahi samajhti. Khaali list par khoj khatam, aur usse pehle ki saari lists `held_back` hain. Phir door padi machines ko chune hue format se milao.

## Code likho

Input padho, `choose_format` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f · m) for f formats and m machines hai aur extra space O(m) beside the answer hai.

Aam galti: Sabke sabse bade numbers mein se chhota le lena. Formats hataye bhi jaate hain, isliye wo number kisi ko na pata ho, ye ho sakta hai.

**Lists par bharosa karo, fallback ko gino, aur ek number ko kabhi "neeche ka sab kuch" mat samjho.**
