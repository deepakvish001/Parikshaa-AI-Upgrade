## Samasya

**Wo alag blocks gino jinke stations ka set do ya zyada padosi stations ho, bina gap ke.**

```text
Input   Output
3       4
dha
dhin
na
```

`d`, `h`, `dh` aur `n` padosi stations par hain. `a` station 2 chhod deta hai, aur har lamba block sirf ek station par hai.

## Samasya samjho

- Phrase ko is se parkha jaata hai ki wo kin stations par hai, kitni baar hai is se nahi.
- Stations road ke kram me hain, to "gap nahi" ka matlab lagataar numbers.
- Ek hi station wala phrase kabhi nahi gina jaata.

> **Note:** Separator letter `z` se bada ho to har LCP ko uske log ke end par kaatna zaroori hai.

## Hal tak pahuncho

### Example 1: teen chhote logs

`ab`, `cab`, `ab` lo. Blocks `a`, `b` aur `ab` stations 1, 2 aur 3 par hain, to teeno safar karte hain. `c` aur `ca` sirf station 2 par hain. Jawab 3 hai.

**Kyun ye example?** Har log ka end ek jaisa hai, isliye dikhta hai ki separator par common hissa kyu rukna chahiye.

### Brute force

Har block ke liye stations ka set rakho. 30000 letters ke do logs me hi karib 900 million blocks hote hain.

### Optimal

Jude hue logs ke saare suffixes sort karo. Theek same occurrences wale blocks ek LCP interval banate hain: unki length parent depth plus 1 se apni depth tak hoti hai. Stack se intervals nikaalo aur har ek ka sabse chhota aur sabse bada station saath rakho. Gap nahi hai agar `lo` se `hi` tak ka har station aakhri baar interval ke start par ya baad me dikha ho. Stations par min segment tree ye batata hai, kyunki intervals left se right band hote hain. Har achhe interval ke liye `depth - parent` jodo.

## Code likho

Input padho, `countPhrases` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phrases-on-unbroken-station-st-run]]

Time complexity O(N log N), N is the total length hai aur extra space O(N log N) hai.

Aam galti: occurrences ki ginti ko `hi - lo + 1` se compare karna. Ek hi station kai occurrences de sakta hai.

**Ek suffix interval ek owner set wali substrings ka poora parivaar hai.**
