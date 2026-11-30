## Samasya

**`t` rounds hain, aur har round `1` se `1000` tak ke question numbers ki ek list hai. Har round ke liye `YES` print karo agar uske saare numbers alag hain, warna `NO`. `allDistinct(a)` likho, saare rounds ke liye ek hi count array ke saath.**

```text
Input          Output
3              YES
4              NO
5 12 7 1       YES
3
9 9 4
2
5 12
```

Round 2 `9` do baar use karta hai. Round 3 round 1 ke `5` aur `12` dobara use karta hai, par wo alag round hai, isliye ye phir bhi `YES` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Jab samasya me kai test cases hon, to poochho: "Kya ek test se agle me kuch aage jaata hai?" Yahan jawab **kuch nahi** hona chahiye, aur ise aisa hi rakhna asli seekh hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **`t` rounds** milte hain, aur har ek **apne aap me** jaancha jaata hai.
- Round `NO` hai agar **koi bhi** number **do ya zyada** baar aaye.
- Numbers chhote hain: **`1` se `1000`**.
- Function saare rounds me **ek count array** share karta hai, isliye use apne baad **safai** karni hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
const int MAXV = 1000;
int cnt[MAXV + 1];  // shared by all rounds

bool allDistinct(const vector<int>& a) {
    // true if all values of a are different; leave cnt all 0 again
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek round), bahar kya aata hai (true ya false), aur kaunsa waada nibhaana hai (lautate waqt `cnt` poora `0` ho).

### Rounds ke baare me sawaal

- Kya round me ek number ho sakta hai? **Haan**, aur wo hamesha `YES` hai.
- Kya round me `1000` se zyada numbers ho sakte hain? **Haan**, `2000` tak. Tab dohraav pakka hai.
- Kya ek number do rounds me aa sakta hai? **Haan**, aur ye allowed hai.
- Kul kitna input? Saare rounds milakar **zyada se zyada `10^5` numbers**, aur `10^4` tak rounds.

### Output ke baare me sawaal

- Har round ka ek shabd: `YES` ya `NO`, kram se.
- Kya "teen baar" "do baar" se alag hai? **Nahi**, dono `NO` hain.

> **Note:** "`n` ka jod zyada se zyada `10^5`" speed ka ishaara hai. Ye kehta hai ki saare rounds ka kul kaam padhe gaye numbers par nirbhar ho, `t` guna kisi bade number par nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
6 6          ->  NO
```

**Kyun ye example?** Sabse chhota dohraav: do barabar numbers.

```text
2 7 2 9 7    ->  NO
```

**Kyun ye example?** Do numbers dohrate hain, aur har ek **theek do baar** aata hai. Jo code ginti `3` ka intezaar kare, wo yahan `YES` kehta hai, jo galat hai.

```text
round 1: 5 12 7 1   ->  YES
round 2: 9 9 4      ->  NO
round 3: 5 12       ->  YES
```

**Kyun ye example?** Round 3 round 1 ke numbers dobara use karta hai. Agar round 1 ki ginti ab bhi array me hai, to round 3 galti se `NO` kehta hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Ek round ke andar sawaal hai "kya ye number **is round me** dekha gaya hai?"
- `1001` boxes wala count array iska jawab ek kadam me deta hai.
- Rounds ke beech har box wapas `0` hona chahiye.

### Brute force

Har round ke liye har jodi positions ki tulna karo.

```python
ok = True
for i in range(n):
    for j in range(i + 1, n):
        if a[i] == a[j]:
            ok = False
```

Ye sahi hai, aur isme koi shared array nahi, isliye kuch leak nahi ho sakta. Par `2000` numbers wala round lagbhag `2·10^6` jodi checks karta hai, aur aise kai rounds ho sakte hain.

### Optimal

**Gino.** Round ke har `x` ke liye `cnt[x]++` karo. Agar box abhi `2` par pahuncha, to round me dohraav hai: `ok = false` karo.

**Reset.** Lautane se pehle, is round ne jo boxes chhue wo wapas `0` hone chahiye. Do tareeke hain:

- Saare `1001` boxes saaf karo. `10^4` rounds par ye lagbhag `10^7` kadam hai. Yahan chal jaata hai, par ye aadat badhti nahi: `10^6` tak ki values par ye `10^10` hota.
- **Usi round par phir chalo aur uski har value ke liye `cnt[x] = 0` karo.** Ye `n` kadam hai, ginne jitna hi. **Sirf wahi reset karo jo use kiya.**

```python
cnt = [0] * (MAXV + 1)

def all_distinct(a):
    ok = True
    for i in range(len(a)):
        x = a[i]
        cnt[x] += 1
        times = cnt[x]
        if times == 2:
            ok = False
    for x in a:
        cnt[x] = 0
    return ok
```

Hum pehle dohraav par jaan-boojhkar nahi rukte: reset loop ko har chhua hua box chahiye, aur ginti poori karne se code seedha rehta hai.

Chalo pehle sample par har round ke index 0 se haath se chalate hain:

- Round 1, `5 12 7 1`: boxes `5`, `12`, `7`, `1` har ek `1` ban jaata hai. Koi `2` nahi, to `ok` true rehta hai. Reset: chaaron wapas `0`. `YES` print karo.
- Round 2, `9 9 4`: `cnt[9] = 1`, phir `cnt[9] = 2`, to `ok = false`; `cnt[4] = 1`. Boxes `9`, `9`, `4` reset karo. `NO` print karo.
- Round 3, `5 12`: `cnt[5] = 1`, `cnt[12] = 1`, kyunki round 1 ne unhe saaf kiya tha. `YES` print karo.

Ek galat raasta jo dekhna chahiye: reset chhod do. Tab round 3 me `cnt[5]` `1` se `2` ho jaata hai, aur hum ek fair round ke liye `NO` print karte hain. Aur bura ye ki galti badhti jaati hai: har agla round pehle ki saari ginti viraasat me paata hai. **Seekh: test cases ke beech shared state saaf karni padti hai, aur sasta tareeka hai theek wahi undo karna jo kiya.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` me `1001` boxes hain, taaki `cnt[1000]` sahi ho? Haan.
- Kya dohraav ka test `cnt[x] == 2` (ya `>= 2`) hai, `> 2` nahi? Haan.
- Kya reset **har** raaste par chalta hai, `YES` aur `NO` dono? Haan, ye akele `return` se pehle chalta hai.
- Kya bada shared array C++ me global aur Java me static hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har round ke andar ki ginti, aur har round ke aakhir me reset.

[[visual:all-distinct-dry-run]]

### Time complexity kya hai?

Har round ginti ke liye `O(n)` aur reset ke liye `O(n)` leta hai. Saare rounds milakar time complexity `O(sum of n)` hai, zyada se zyada lagbhag `2·10^5` kadam.

### Space complexity kya hai?

Shared count array ke liye `O(1000)`, jo ek baar banta hai.

### Dilchasp observations

- Reset loop ginne wala loop hi hai jo "ulta" chalta hai: ye theek wahi undo karta hai jo kiya gaya.
- Reset ka kharcha test ke size jitna hona chahiye, array ke size jitna nahi.
- `1000` se zyada numbers wale round me dohraav hona hi hai, pigeonhole idea se: boxes se zyada numbers.

### Aam galtiyan

- Kabhi reset na karna, to baad ke rounds purani ginti dekhte hain.
- `cnt[x] > 2` jaanchna, jo theek do baar dekha number chhod deta hai.
- Pehle dohraav par jaldi lautna aur reset chhod dena.
- Values badi hon tab har round me poora array saaf karna.

### Edge cases jo hamare tests jaanchte hain

Ek number wala round, ek hi round do baar, `NO` round ke baad uske numbers dobara use karne wale rounds, theek do baar dekhe numbers, ek number chhah baar, ek round me `1000` alag numbers, ek round me `2000` numbers, aur kuch hi numbers se bane `10^4` chhote rounds.

### Interview follow-ups

- "Har round me kitne alag numbers hain, ye print karo." Jab bhi koi box `0` se `1` ho, `1` jodo.
- "Values `10^9` tak?" Har round ke liye hash set lo, ya aage ke stage me round sort karke padosiyon ki tulna karo.

**Reflection naye idea ko purane se jodta hai: sirf use hue boxes reset karna wahi "gino, phir undo karo" jodi hai jo tum kisi bhi shared counter ke saath use karte.**
