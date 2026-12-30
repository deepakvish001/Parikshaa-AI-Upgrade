## Samasya

**Wo route dhoondho jiska prefix path ke sabse zyada parts cover kare, aur uske baad hi method dekho.**

```text
Input                             Output
10                                to powerdesk
route /bill GET,POST powerdesk    404
route /land GET,DELETE revenue    to revenue
route /land/records GET patwari   to tehsil
route /land/records/ PUT tehsil   405 GET PUT
ask GET /bill/pay                 405 DELETE GET
ask GET /billing
ask GET /land/map
ask PUT /land/records/17
ask DELETE /land/records/17
ask POST /land/
```

`DELETE /land/records/17` ko `/land` aur `/land/records` dono cover karte hain. Doosre me zyada parts hain, isliye faisla wahi karta hai, aur wo sirf GET aur PUT jaanta hai.

## Samasya samjho

- `404` kehta hai ki is path ko yahan koi nahi jaanta. `405` kehta hai ki path sahi hai aur method galat, aur sahi methods bhi batata hai.
- Parts poore milaaye jaate hain, isliye lambe naam wala daftar chhote naam wale me kabhi nahi phansta.
- Ek path ka padhna aur likhna do services me ho sakta hai: ye do routes wala ek prefix hai.

> **Note:** Routing table me lines ke kram ka koi matlab nahi. Matlab sirf prefix ki lambai ka hai.

## Hal tak pahuncho

### Example 1: ek inkaar jise tikna chahiye

`/ration` par service `food` ke liye GET aur POST hain; `/ration/audit` par `audit` ke liye GET. `POST /ration/audit/5` aata hai. Teen parts: table me nahi. Do parts, `ration` aur `audit`: mil gaya. POST list me nahi, isliye jawab `405 GET` hai.

**Kyun ye example?** Wapas chhote par jaate to request `food` ko milti, jo audit ke baare me kuch nahi jaanta aur galat record bana sakta hai.

### Brute force

Har request ke liye har route dekho. 1000 routes aur 1000 requests par das lakh comparisons, aur har naya daftar saari requests ko dheema karta hai.

### Optimal

Prefix ko parts me kaato aur unhe dictionary ki key banao; uske neeche method se service ki chhoti table rakho. Request ke liye pehle saare parts dekho, phir ek kam, 0 tak. Pehla jo mile wahi sabse lamba prefix hai. Routes kitne bhi hon, zyada se zyada 13 lookups lagte hain.

## Code likho

Ek `Gateway` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p²) per request for p parts hai aur extra space O(r) hai.

Aam galti: Ye poochna ki path prefix ke text se shuru hota hai ya nahi. Ye tab tak chalta hai jab tak `bill` ke bagal me `billing` naam ka daftar nahi khulta, aur phir uske log galat desk par pahunchte hain.

**Pehle path, poore parts me aur sabse lamba jeete; phir method; aur har inkaar bataye ki dono me se kya galat tha.**
