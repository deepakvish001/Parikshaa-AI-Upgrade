## Samasya

**Batao ki ek page kisne dekha, sabse pehle kis raaste se, aur kiske liye trail kuch keh nahi sakta.**

```text
Input
1
{"file": "F-88", "rev": 3, "trail": [{"kind": "answer", "at": "2026-03-02T10:00", "who": "ira", "id": "N1", "found": ["F-88", "F-12"], "sources": [["F-88", 3]], "used": []}, {"kind": "open", "at": "2026-03-02T11:30", "who": "bala", "file": "F-88", "rev": 4}, {"kind": "pass", "at": "2026-03-02T12:15", "who": "chitra", "id": "N1"}, {"kind": "answer", "at": "2026-03-02T13:00", "who": "dev", "id": "N2", "found": ["F-12"], "sources": [["F-12", 1]], "used": []}]}

Output
{"saw": [{"at": "2026-03-02T10:00", "how": "N1", "who": "ira"}, {"at": "2026-03-02T11:30", "how": "file", "who": "bala"}, {"at": "2026-03-02T12:15", "how": "N1", "who": "chitra"}], "unclear": []}
```

`N1` revision 3 se likha gaya, isliye page le jaata hai: Ira tak 10:00 baje, aur Chitra tak jab wo aage diya gaya. Bala ne baad wala revision khola, usme bhi page hai.

## Samasya samjho

- Answer apne sources ki copy hai, use kiye hue answers ki bhi.
- Jo sirf found hua, wo kabhi dekha nahi gaya.
- Khoyi hui line ka matlab "hum nahi jaante" hai, "nahi" nahi.

> **Note:** Ye sirf isliye chalta hai ki har answer ne likhe jaane ke din apne sources aur unke revisions rakhe. Trail baad mein nahi banaya ja sakta.

## Hal tak pahuncho

### Example 1: hospital jo poochhta hai ki galat lab report kisne padhi

Note `A` ne report use ki, note `B` ne `A`, note `C` ne `B` aur khoya hua `X`, note `D` ne sirf `X`. `A`, `B` aur `C` use le jaate hain, `D` unclear hai. Jis doctor ne Somvaar ko `D` aur Shukravaar ko `B` padha, usne Shukravaar se dekha hai.

**Kyun ye example?** `C` aur `D` dono mein khoya hua note hai, aur sirf ek ke liye usse fark padta hai.

### Brute force

Page se seedhe likhe answers se shuru karo. Saare answers par chalo aur jinhone dher mein se koi use kiya unhe jodo, jab tak koi chakkar kuch na jode. Khoye huon ke saath bhi yahi. Har chakkar poora trail padhta hai, aur lambi chain ko kai chakkar chahiye.

### Optimal

Har answer se ek baar poocho: kya usme wo source hai? Warna uske use kiye answers mein sabse mazboot word lo, yes unclear se upar, unclear no se upar. Word yaad rakho. Phir lines par ek baar chalo, har person ka sabse chhota pal rakho, aur jinke paas sirf shak hai unhe doosri list mein daalo.

## Code likho

Input padho, `who_saw` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l + all used IDs) per case hai aur extra space O(l) hai.

Aam galti: Lines gayab hone par bhi judge ko saaf list bhej dena. Sachcha "Esha ke liye hum keh nahi sakte" bhi jawab ka hissa hai.

**Page ka har answer mein peecha karo, aur jahan trail toot-ta hai wahan saaf bolo.**
