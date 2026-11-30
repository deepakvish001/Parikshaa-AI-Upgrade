## Samasya

**Ek auto meter pehle 1500 metre ke 30 rupaye leta hai, uske baad har shuru hue kilometre ke 15 rupaye, aur pehle 5 ke baad har waiting minute ka 1 rupaya. `t` rides me se har ek ka fare print karo.**

```text
Input          Output
5              30 30 46 67 75
1200 0
1500 5
1501 6
3500 12
4200 3
```

Pehli do rides base doori ke andar rehti hain aur zyada se zyada 5 minute rukti hain, isliye 30 deti hain. 1501 metre ki ride naye kilometre me 1 metre jaati hai, aur wo poora kilometre charge hota hai.

## Samasya samjho

Turant code par mat koodo. Ye ek story problem hai, isliye lesson wali aadat lagate hain: **input**, **output** aur **niyam** nikaalo, aur baaki sab ko sajawat samjho.

> **Note:** Interview me code se pehle niyam apne shabdon me dohraao. "1500 m tak base 30, phir har shuru hua km 15, phir 5 ke baad har minute 1" chhota hai, aur agar koi niyam galat samjha, to interviewer tumhe abhi rok sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `t` rides, har line me ek, har ek me doori `d` metre me aur waiting time `w` minute me.
- **Output:** ek line me `t` fares, rides ke usi kram me.
- **Niyam 1:** fare **30** se shuru hota hai, aur ye 30 rupaye pehle **1500 metre** cover karte hain.
- **Niyam 2:** 1500 metre ke baad **har shuru hua kilometre** 15 ka hai. Shabd "shuru hua" hi jaal hai: kilometre me 1 metre bhi gaye to poore 15 lagte hain.
- **Niyam 3:** pehle **5** waiting minute free hain. Sirf paanchve ke baad wale minute 1 rupaye ke hain.

Ravi, Pune aur meter sajawat hain. Ye maths nahi badalte.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long fareOf(long long d, long long w) {
    // the fare of one ride
}

vector<long long> rideFares(const vector<long long>& dist, const vector<long long>& wait) {
    // box i of the answer = fareOf(dist[i], wait[i])
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (ek ride) aur bahar kya aata hai (ek number).

### Rides ke baare me sawaal

- Kya ride 1500 metre se chhoti ho sakti hai? **Haan**. Tab sirf base fare lagta hai.
- Kya doori theek 1500 ho sakti hai, ya theek 1500 plus poore kilometre? **Haan**. Yahi khatarnak values hain.
- Kya waiting time 0 ho sakta hai? **Haan**. Aur theek 5 bhi ho sakta hai, jo abhi bhi free hai.
- Fare kitna bada ho sakta hai? **15610**, 10^6 metre aur 600 minute ke liye. Ye `int` me aa jaata hai; phir bhi surakshit aadat ke liye hum `long long` / `long` lete hain.

### Output ke baare me sawaal

- Har ride ka ek fare, ek line me, single spaces, input ke kram me.
- Har fare kam se kam 30 hai, kyunki har ride base fare deti hai.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle ek chhota example haath se hal karo.**

```text
1200 0    ->  30
```

**Kyun ye example?** Ye sabse aasan case hai: ride base doori ke andar khatam hoti hai aur koi waiting nahi. Sirf niyam 1 lagta hai.

```text
1501 6    ->  46
```

**Kyun ye example?** Ye dono seemaon ke theek baad hai. 1500 ke 1 metre baad ek kilometre shuru hota hai (15), aur 6 minute free 5 se 1 minute zyada hai (1). To 30 + 15 + 1 = 46.

```text
4200 3    ->  75
```

**Kyun ye example?** Extra doori 2700 metre hai: do poore kilometre aur ek adhoora. Adhoora bhi charge hota hai, to 3 kilometre, 30 + 45 = 75. 3 minute ka waiting free hai.

Chalo kuch extras ke liye kilometre haath se nikaalte hain:

| extra metres | started km |
|---|---|
| 1 | 1 |
| 1000 | 1 |
| 1001 | 2 |
| 2700 | 3 |

Pattern hai "1000 se bhaag do aur **round up** karo". Lesson ne round up ka integer roop diya tha: 1000 se bhaag ke liye `(x + 999) / 1000`. Table par jaancho: `(1 + 999) / 1000 = 1`, `(1000 + 999) / 1000 = 1`, `(1001 + 999) / 1000 = 2`, `(2700 + 999) / 1000 = 3`. Mel khaata hai.

Kuch observations:

- Teeno niyam **alag-alag** hain: doori aur waiting jud jaate hain, kabhi mix nahi hote.
- Har niyam ki ek seema hai (1500 metre, 5 minute), aur "seema se neeche kuch nahi" ka matlab 0 hai, kabhi negative number nahi.
- Har ride akeli gini jaati hai, isliye ek ride ka ek function aur array par ek loop kaafi hai.

### Brute force

Sabse seedha idea meter ki tarah chalta hai: 1500 ke baad ride ko metre-metre chalo, aur jab bhi 1000 metre ka naya block shuru ho, 15 jodo. Phir waiting minute ek-ek karke dekho aur paanchve ke baad har minute ke liye 1 jodo.

```python
fare = 30
for m in range(1501, d + 1):
    if (m - 1501) % 1000 == 0:
        fare += 15
```

Ye sahi hai, aur hamare formula ko jaanchne ka achha tareeka hai. Par ek ride 10^6 metre ki ho sakti hai aur 2·10^4 tak rides hain, to loop lagbhag 2·10^10 kadam le sakta hai. Lesson ki table kehti hai ye bahut dheema hai: hume formula chahiye.

### Optimal

Har niyam ek line ban jaata hai:

```python
km = 0
if d > 1500:
    km = (d - 1500 + 999) // 1000
late = 0
if w > 5:
    late = w - 5
fare = 30 + 15 * km + late
```

Chalo ride `3500 12` par haath se chalate hain, pehli line se:

- `d > 1500`? Haan. `km = (3500 - 1500 + 999) // 1000 = 2999 // 1000 = 2`.
- `w > 5`? Haan. `late = 12 - 5 = 7`.
- `fare = 30 + 15 · 2 + 7 = 67`.

> **Note:** Har niyam se pehle wala `if` hi chhoti rides ko surakshit rakhta hai. `if d > 1500` ke bina, 100 metre ki ride Python me `(100 - 1500 + 999) // 1000 = -401 // 1000 = -1` deti hai, aur fare gir kar 15 ho jaata hai. Pehle seema jaancho, phir hisaab karo.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `km = (d - 1500) / 1000` likhte hain. `4200` par ye `2700 / 1000 = 2` deta hai, to fare 60 aata hai, 75 nahi. Aakhri 700 metre muft me chal gaye. **Seekh: jab story "har shuru hua" ya "adhoora bhi" kahe, to matlab round up hai, seedha bhaag nahi.**

## Code likho

Agar haath ke examples aur formula ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `fareOf` base doori 1500 (1000 nahi) leta hai? Haan.
- Kya round up 1000 se bhaag se pehle `+ 999` ke saath likha hai? Haan.
- Kya waiting sirf minute 5 ke baad `w - 5` se charge hota hai? Haan.
- Kya `rideFares` 0 se `t - 1` tak **har** box bharta hai? Loop `t` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam niyam padhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ride-dar-ride chalte dekhte hain: shuru hue kilometre, paid minute aur fare.

[[visual:auto-fare-dry-run]]

### Time complexity kya hai?

Har ride me tay ginti ke kadam lagte hain, to har ride `O(1)` hai aur kul time complexity `O(t)` hai.

### Space complexity kya hai?

Hum doori, waiting aur fares ke arrays rakhte hain: `O(t)`.

### Dilchasp observations

- "Shuru hua" ka matlab round up. `(x + 999) / 1000` iska integer tareeka hai, bina floating point ke.
- Yahan seema wali value saste taraf hai: theek 1500 metre aur theek 5 minute abhi bhi free hain.
- Brute force (metre-metre chalna) chhoti rides par formula ko jaanchne ke liye kaam ka hai, chahe asli limits ke liye bahut dheema ho.

### Aam galtiyan

- Kilometre ke liye seedha bhaag (floor), jo adhoora kilometre chhod deta hai.
- Saare waiting minute charge karna, 5 free minute bhool kar.
- Kilometre 1500 ki jagah 1000 metre se shuru karna.
- `if` bhool jaana aur 1500 metre se chhoti ride par ajeeb value paana.

### Edge cases jo hamare tests jaanchte hain

1499, 1500, 1501, 2500 aur 2501 metre ki rides; 4, 5, 6 aur 7 minute ka waiting; sabse chhoti ride (1 metre); sabse lambi ride sabse lambe waiting ke saath; aur ek test me 20,000 rides.

### Interview follow-ups

- "Raat ki ride din ke fare se 1.5 guna hai. Kya badlega?" Din ka fare nikaalo, phir integers me guna karo, jaise `fare * 3 / 2`, aur poochho ki round kaise karna hai.
- "10 km ke baad rate badal jaata hai." Ek doosri seema jodo, bilkul pehli jaisi.

**Reflection naye idea ko purane se jodta hai: "har shuru hua kilometre" wahi round-up bhaag hai jo lesson ke water tank me tha, bas aage ek base doori ke saath.**
