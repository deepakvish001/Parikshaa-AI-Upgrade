## Samasya

**Dinon ka sabse chhota set dhoondho jinka use ya report corrections ke baad alag ho sakta hai.**

```text
Input
1
{"readings": {"AP-1": {"2025-06-01": 100, "2025-06-06": 150, "2025-06-11": 190, "2025-06-16": 260, "2025-06-21": 300}}, "corrections": [{"meter": "AP-1", "day": "2025-06-11", "kwh": 170}], "window": 3, "last": "2025-06-30"}

Output
{"report": [["2025-06-07", "2025-06-18"]], "use": {"AP-1": [["2025-06-07", "2025-06-16"]]}}
```

Sample 1 mein 11 June ki reading 6 aur 16 June ki readings ke beech hai, isliye das dinon ka use badalta hai. 3 din ki window do reports aur jodti hai.

## Samasya samjho

- Reading do taraf kaam karti hai: ek hissa khatam karti hai aur agla shuru karti hai.
- Jodi hui reading ke padosi nayi table mein hain, hataayi hui ke purani table mein the.
- Report ki pahunch sirf aage jaati hai, kyunki report peeche dekhti hai.

> **Note:** Raat se pehle ye ranges customer ko dikhana achhi aadat hai; unhe aksar ek aur galat row ka pata hota hai.

## Hal tak pahuncho

### Example 1: galat din par likhi hui reading

Din 1, 10 aur 20 par readings hain; din 10 wali asal mein din 14 ki hai. Purani table mein din 10 ki pahunch din 2 se 20 thi. Nayi table mein din 14 ki pahunch bhi din 2 se 20 hai. Isliye 2 se 20 ka use dobara chalta hai, aur 2 ki window ke saath 2 se 21 ki reports.

**Kyun ye example?** Khiski hui ek reading do corrections hai, aur dono tables chahiye.

### Brute force

Har meter aur din ke liye dono tables mein do readings dhoondho aur milao, phir har report ki window dekho. Yahi paribhasha hai, aur bahut saare meters aur saalon ke saath isme der lagti hai.

### Optimal

Wo din nikaalo jinki reading dono tables mein alag hai. Jis table mein aisa din hai, wahan pichhli reading se uski range aur agli reading tak ki range lo. Har meter ke liye jodo. Reports ke liye har range ko `window - 1` se lamba karo, `last` par roko, aur phir se jodo.

## Code likho

Input padho, `run_again` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case, n readings and corrections hai aur extra space O(n) hai.

Aam galti: Sirf theek kiya hua din dobara chalana, ya sirf uske baad ke din. Usse pehle ke din bhi galat number se baante gaye the.

**Row ke peeche har us cheez tak jao jo use padhti hai, correction se pehle bhi aur baad mein bhi.**
