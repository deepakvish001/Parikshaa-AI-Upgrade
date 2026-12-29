## Samasya

**Desks ke moves ko unke hone ke pal se jodo, aur utne hi pages maango jitne rule ke hisaab se zaroori hain.**

```text
Input
1
{"need": 9, "desks": [{"name": "coins", "pages": [[{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}, {"at": "2026-03-02T11:00:00+05:30", "object": "C-3"}]]}, {"name": "photos", "pages": [[{"at": "2026-03-02T09:30:00+05:30", "object": "P-8"}, {"at": "2026-03-02T10:15:00+05:30", "object": "P-1"}]]}]}

Output
{"diary": [["coins", "C-12"], ["photos", "P-8"], ["photos", "P-1"], ["coins", "C-3"]], "pages": [1, 1]}
```

09:30 par dono desks ka move hai, aur coins pehle hai. Phir 10:15 ka P-1 aur 11:00 ka C-3 aata hai, aur kuch nahi bachta.

## Samasya samjho

- Agla move hamesha kisi desk ka pehla bacha hua move hota hai.
- Khaali page desk ke baare mein kuch nahi batata; sirf `next` batata hai.
- Aakhri chahiye move ke baad kisi se nahi maangte, chahe kisi desk ka haath khaali ho.

> **Note:** Text mein zone na hota to ye hal hi nahi hota. Pehle din hi UTC se doori wale times maango.

## Hal tak pahuncho

### Example 1: coins 09:40+05:30 par, London 04:05Z par, New York ka ek desk 03:40-05:00 par

UTC mein ye 04:10, 04:05 aur 08:40 hain, isliye pehle London, phir coins, phir New York. Text ki tarah kram New York, London, coins hota.

**Kyun ye example?** London ka coins se pehle aana text mein bhi sahi hai. Aisi tulna galat hone se pehle bahut baar sahi ho sakti hai.

### Brute force

Saare desks ke saare pages lao aur sort karo. Diary sahi banti hai, par das lines ke liye desks apna poora itihaas bhejte hain.

### Optimal

Har desk ke bache hue moves rakho, aur unka pehla heap mein daalo, (pal, desk ki jagah) ki tarah. Sabse chhota lo, likho, aur sirf usi desk ko refill karo, wo bhi tab jab ek aur move chahiye. `d` desks hon to har move ka kharch `log d` hai.

## Code likho

Input padho, `first_moves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log d) per case, m moves fetched, d desks hai aur extra space O(d) pages held hai.

Aam galti: Move lete hi refill karna. Ek jaisa lagta hai, par tab diary ka aakhri move aisa page mangwa leta hai jo koi nahi padhta.

**Har desk ka ek move dekho, aur baaki ke liye aalsi raho.**
