## Samasya

**Cricket ke spells `overs.balls` ki tarah likhe jaate hain, jahan ek over me 6 balls hain aur balls wala hissa 0 se 5 hai. `k` spells jodo aur total usi roop me print karo.**

```text
Input          Output
3              10.2
3 4
2 4
4 0
```

`3.4` me `6 · 3 + 4 = 22` balls hain, `2.4` me `16` aur `4.0` me `24`. Ye `62` balls hain, aur `62 = 6 · 10 + 2`, to total `10.2` hai.

## Samasya samjho

Turant code par mat koodo. Ye story seedha jodna lagti hai, aur isi wajah se isme galti aasan hai. `3.4` ka dot decimal point **nahi** hai.

> **Note:** Interview me jab story koi jaana-pehchana likhne ka tareeka use kare (time, date, overs, feet aur inch), to poochho ki ek unit kisse bani hai. "Ek over me kitni balls?" yahan poori samasya hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `k` spells, har line me ek, har ek do integers `o b` ki tarah (spell `o.b`).
- **Output:** ek line, total `O.B` ki tarah, jahan `B` 0 se 5 hai.
- **Niyam 1:** ek over **6 balls** ka hai, to spell `o.b` me `6 · o + b` balls hain.
- **Niyam 2:** jawab ka balls wala hissa **kabhi 6 ya zyada nahi**: 6 balls hamesha agla over ban jaati hain.
- **Niyam 3:** poore overs wala total `.0` ke saath print hota hai, jaise `10.0`.

Meena, Chennai aur season sajawat hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long totalBalls(const vector<long long>& overs, const vector<long long>& balls) {
    // add 6 * overs[i] + balls[i] for every spell
}

string asOvers(long long total) {
    // full overs, a dot, then the balls left over
}
```

Andar ka code abhi nahi pata, par ye pata hai ki plan ke do hisse hain: balls me badlo, aur wapas overs me.

### Spells ke baare me sawaal

- Kya spell ka balls wala hissa 6 ho sakta hai? **Nahi**. Ye hamesha 0 se 5 hai.
- Kya spell sirf balls ka ho sakta hai, jaise `0.4`? **Haan**.
- Kya spell `0.0` ho sakta hai? **Nahi**. Har spell me kam se kam 1 ball hai.
- Total kitna bada ho sakta hai? **Lagbhag 3·10^7 balls** (`50.5` ke 10^5 spells). Ye `int` me aa jaata hai; phir bhi surakshit aadat ke liye 64-bit lete hain.

### Output ke baare me sawaal

- Ek line, `O.B`, jahan `B` 0 se 5 hai.
- Poore overs `.0` par khatam hote hain. Hum kabhi bina dot ke `10` print nahi karte.

## Hal tak pahuncho

Chalo pehle chhote examples haath se hal karte hain.

```text
0.4 + 0.4   ->  1.2
```

**Kyun ye example?** Ye jaal ka sabse chhota roop hai. Decimal ki tarah ye `0.8` lagta hai. Balls me ye `4 + 4 = 8` balls hai, yaani 1 over aur 2 balls.

```text
0.3 + 0.3   ->  1.0
```

**Kyun ye example?** Balls theek ek over banati hain, to balls wala hissa 0 ho jaata hai. Ye jaanchta hai ki hum `.0` print karte hain.

```text
0.5 + 0.5 + 1.3 + 0.1   ->  3.2
```

**Kyun ye example?** Balls wale hisse jud kar `14` bante hain, do overs se zyada. Jo program sirf ek baar carry kare, ya bilkul na kare, wo yahan fail hota hai.

Chalo haath ka kaam ek table me likhte hain, har spell ko balls me badal kar:

| spell | balls | total so far |
|---|---|---|
| 3.4 | 22 | 22 |
| 2.4 | 16 | 38 |
| 4.0 | 24 | 62 |

Kuch observations:

- Do units saath-saath (overs aur balls) jodna mushkil hai. **Ek unit** (balls) aasan hai: seedha jod.
- Balls ko wapas overs me badalna lesson ka bus rows wala idea hai: 6 ke poore group `total / 6` hain, aur bachat `total % 6`.
- `% 6` ki bachat hamesha 0 se 5 hoti hai, isliye niyam 2 apne aap sahi rehta hai.

### Brute force

Sabse seedha idea pencil wale scorer ki nakal karta hai: ek scoreboard `O.B` rakho aur har ball ek-ek karke jodo. Jab bhi `B` 6 ho, `O` me 1 jodo aur `B` ko wapas 0 karo.

```python
O, B = 0, 0
for _ in range(6 * o + b):
    B += 1
    if B == 6:
        O += 1
        B = 0
```

Ye sahi hai, aur dikhata hai ki carry kyun hota hai. Par ye har ball ka ek kadam leta hai. `10^5` spells aur har spell me `305` tak balls ke saath, ye lagbhag `3·10^7` kadam hain, Python me dheema aur har jagah bekaar. Bhaag saara carry ek saath kar deta hai.

### Optimal

Sab kuch balls me badlo, jodo, aur ek baar wapas badlo:

```python
total = 0
for i in range(len(overs)):
    total += 6 * overs[i] + balls[i]
full = total // 6
left = total % 6
```

Chalo pehle sample par index 0 se haath se chalate hain:

- `i = 0`: `6 · 3 + 4 = 22`, to `total = 22`.
- `i = 1`: `6 · 2 + 4 = 16`, to `total = 38`.
- `i = 2`: `6 · 4 + 0 = 24`, to `total = 62`.
- `full = 62 // 6 = 10` aur `left = 62 % 6 = 2`. Jawab `10.2` hai.

> **Note:** Achha plan aksar samasya ko ek aasan samasya me badalna hota hai. "Overs jodo" mushkil hai; "balls jodo" aasan. Lesson ka Plan kadam yahi hai: data ka wo roop dhoondho jisme niyam saral ho jaaye.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar overs aur balls alag-alag jodte hain aur phir balls ko ek `if` se theek karte hain: "agar balls ≥ 6, to ek over jodo aur 6 ghatao". Doosre sample me balls jud kar 14 hoti hain. Ek `if` unme se sirf 6 ko over me daalta hai aur 8 chhod deta hai, jo abhi bhi zyada hai. **Seekh: jab carry kai baar ho sakta hai, to bhaag aur remainder lo, ek `if` nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har spell `6 · o + b` balls me badla, 6 ke saath (10 nahi)? Haan.
- Kya total 0 se shuru hua aur loop 0 se `k - 1` tak har box dekhta hai? Haan.
- Kya `asOvers` usi total par `/ 6` aur `% 6` lagata hai? Haan.
- Kya poore overs `X.0` ki tarah print hote hain? Haan, `% 6` 0 deta hai aur hum use print karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki dot decimal point nahi hai.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har spell balls me badalta hai, phir total wapas overs me.

[[visual:overs-dry-run]]

### Time complexity kya hai?

Har spell me ek jod aur ant me ek bhaag: time complexity `O(k)` hai.

### Space complexity kya hai?

Input ke do arrays ke liye `O(k)`, aur extra `O(1)`.

### Dilchasp observations

- Balls wale hisse ke liye overs ek **base 6** ginti hain, jaise ghante aur minute base 60 ginti hain. Wahi "ek unit, phir bhaag" plan time ke liye bhi chalta hai.
- Jawab me kabhi 6 ya zyada balls nahi hoti, kyunki `% 6` 6 nahi de sakta. Niyam maths se bana rehta hai, kisi extra check se nahi.
- Brute force (ball-ball) abhi bhi kaam ka hai: chhote inputs par formula aise hi jaanchte hain.

### Aam galtiyan

- Spells ko decimals ki tarah jodna, to `0.4 + 0.4` `0.8` ban jaata hai.
- Balls wale hisse bina carry ke jodna, jo `1.14` jaisi cheezein print karta hai.
- `if` se sirf ek baar carry karna, jo tab fail hota hai jab bachi balls 12 ya zyada hon.
- Overs ko balls me badalte waqt 6 ki jagah 10 lena.

### Edge cases jo hamare tests jaanchte hain

Balls jo theek ek over banati hain; carry jo poore over par khatam hota hai; sirf poore overs; sirf single balls; ek spell jisme jodne ko kuch nahi; sabse lambe spells; bahut saare carry ke saath 10^5 spells.

### Interview follow-ups

- "Bowler ki economy print karo: har over ke runs." Phir balls lo: `runs · 6 / balls`, aur poochho ki round kaise karna hai.
- "`h:mm` me likhe time jodo." Wahi plan, 6 ki jagah 60 ke saath.

**Reflection naye idea ko purane se jodta hai: overs jodna 6 ki rows wali bus rows table hai, jab hum har spell ko ek unit me badal dete hain.**
