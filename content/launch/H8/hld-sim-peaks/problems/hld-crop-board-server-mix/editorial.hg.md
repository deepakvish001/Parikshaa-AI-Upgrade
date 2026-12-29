## Samasya

**Shaant raat, vyast mandi aur thode se harvest days ko teen tarah ke servers se dhako, sabse chhote bill me, aur kabhi kam na pado.**

```text
Input
2
{"kinds": [[25, [2, 2, 2, 2, 2, 3, 6, 8, 8, 8, 8, 8, 6, 6, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2]], [5, [2, 2, 2, 2, 2, 5, 12, 15, 15, 15, 14, 14, 12, 10, 6, 4, 3, 3, 3, 3, 2, 2, 2, 2]]], "open": 6, "close": 14, "full_price": 100, "market_price": 50, "hour_price": 10, "full_deposit": 40, "market_deposit": 20, "spare": 7, "cash": 300, "budget": 19500}
{"kinds": [[25, [2, 2, 2, 2, 2, 3, 6, 8, 8, 8, 8, 8, 6, 6, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2]], [5, [2, 2, 2, 2, 2, 5, 12, 15, 15, 15, 14, 14, 12, 10, 6, 4, 3, 3, 3, 3, 2, 2, 2, 2]]], "open": 6, "close": 14, "full_price": 100, "market_price": 50, "hour_price": 10, "full_deposit": 40, "market_deposit": 20, "spare": 7, "cash": 150, "budget": 100000}

Output
{"full": 3, "market": 5}
never_short:ok deposit:ok cost:ok
null
no design
```

3 full contracts raat chalate hain, 5 market contracts aam subah, aur harvest ka peak ghante ke hisaab se aata hai.

## Samasya samjho

- Contract ghante ke hisaab se sasta hai, par sote hue bhi paisa leta hai.
- Ghante wala server mehenga hai, par zaroorat na ho to kuch nahi leta.
- Ghante wale servers ki bhi ek seema hai. Sabse vyast din par baaki sab ko bhi wahi chahiye.

> **Note:** Mandi ke ghanton me dono contracts ek doosre ki madad karte hain. Full contract market contract ko kam kaam ka bana deta hai, isliye unhe ek ke baad ek nahi gin sakte.

## Hal tak pahuncho

### Example 1: ek aur contract lena theek hai?

Market contract din ka 50 leta hai aur ek ghanta 10. Wo din me 5 se zyada busy ghanton par faayda deta hai. Maan lo 4th server mandi ke 7 ghanton me chahiye: contract din ka 20 bachata hai. 9th sirf 2 ghante chahiye: ghante se 20 lagte hain, contract se 50.

**Kyun ye example?** Isliye din ke sabse neeche wale servers contract par hone chahiye aur peak ka upar wala hissa ghante ke hisaab se, jahan tak pool chale.

### Brute force

90,601 mix me se har ek ke liye season chalao. 4 kism ke din ho to har ek me 96 ghante hain, aur ye bahut dheema hai.

### Optimal

Mandi ke bahar ke ghante sirf `full` dekhte hain, andar ke sirf `full + market`. Isliye do tables banao, har samooh ki ek: `k` chal rahe servers par season me kitne extra server-ghante hain? Phir mix ka bill har table me ek nazar aur ek chhota jod hai. `full` aur `market` wahan se shuru karo jahan `spare` kaafi ho, cash khatam hone par ruko, aur sabse sasta rakho.

## Code likho

Input padho, `mix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(full · market + hours · full) hai aur extra space O(full) hai.

Aam galti: Ausat ghante ya peak ke hisaab se contracts lena. Ausat harvest days par kam padta hai, aur peak un servers ka paisa deta hai jo zyadatar din sote hain.

**Jo hamesha busy hai use reserve karo, peak ghante ke hisaab se lo, aur dekh lo ki wo ghante sach me milenge.**
