## Samasya

**Har plan me wo listed pumps gino jinke junction par kisi doosre listed pump ka paani unke start tak aa jaata hai.**

```text
Input            Output
4 2              2
1 2 3            0
2 3 4
2 4 2
3 1 0 3 10 4 5
2 3 0 4 0
```

Plan 1 me junction 1 ka pump sabse pehle chalta hai aur baaki dono ko cover karta hai. Plan 2 me dono pumps saath chalte hain aur paani turant doosre tak nahi pahunch sakta.

## Samasya samjho

- Plan junctions ka ek set hai, har ek ka apna start minute.
- Pump ka apna paani nahi ginta: sirf doosre listed pumps use gair-zaroori bana sakte hain.
- Jo pump khud gair-zaroori hai uska paani bhi ginta hai, aur isse jawab nahi badalta: jo use cover karta hai wo aur bhi jaldi pahunchta hai.

> **Note:** Theek start minute par pahunchna kaafi hai.

## Hal tak pahuncho

### Example 1: door ka jaldi wala pump

Junctions 2, 3 aur 4 ek line me hain, 2 aur 3 ke beech 1 metre aur 3 aur 4 ke beech 10 metre. Pumps 2 aur 3 minute 100 par chalte hain, pump 4 minute 0 par. Pump 4 junction 3 par minute 10 aur junction 2 par minute 11 par pahunchta hai, to do pumps zaroori nahi.

**Kyun ye example?** Pump 3 ka sabse paas wala padosi pump 2 hai, aur wo madad nahi karta. Madad door se aati hai.

### Brute force

Har listed pump se poora tree ghoomo aur baakiyon ko check karo. Ek plan me `k · n` steps, yaani limit par 900000000.

### Optimal

Har listed junction ke liye baaki sab listed pumps me sabse chhota `start + distance` chahiye. Chhota tree banao: listed junctions entry time se sorted, aur har do padosiyon ka lowest common ancestor. Har listed node ko uska start do. Neeche se upar wale pass me har child ki best value, edge length jodkar, parent ko do. Upar se neeche wale pass me parent ki best value child ko do, par agar best usi child se aayi thi to second best lo. Har node par do values rakho, direction ke saath. Listed pump zaroori nahi agar khud ko chhodkar kisi direction ki best value uske start se badi na ho.

## Code likho

Input padho, `countIdle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pumps-not-worth-starting-today-run]]

Time complexity O((n + Σk) log n) hai aur extra space O(n log n) hai.

Aam galti: node par sirf ek best value rakhna. Tab node ka apna start upar jaakar wapas aata hai, aur pump khud se hi mil jaata hai.

**Jab node ko khud ko nahi dekhna ho, to alag taraf se aayi do best values rakho.**
