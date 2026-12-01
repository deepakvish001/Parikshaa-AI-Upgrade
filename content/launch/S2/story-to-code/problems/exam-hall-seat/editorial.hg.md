## Samasya

**Ek exam centre me `s` seats wale `h` halls hain, jo roll numbers `1, 2, ..., h · s` se hall-dar-hall bharte hain. Har poochhe gaye roll number ka hall aur seat print karo, dono 1 se gin kar.**

```text
Input              Output
3 40               1 1
5                  1 40
1 40 41 75 120     2 1
                   2 35
                   3 40
```

Roll 40 hall 1 ki **aakhri** seat hai, aur roll 41 hall 2 ki **pehli** seat. In dono ko sahi karna hi poori samasya hai.

## Samasya samjho

Turant code par mat koodo. Ye story ginne ke do tareeke milati hai: log 1 se ginte hain, aur bhaag 0 se ginna pasand karta hai. Bugs isi mel me rehte hain.

> **Note:** Interview me formula likhne se pehle seema wali values bol kar aazmao: "roll 40 hall 1, seat 40 hai; roll 41 hall 2, seat 1 hai". Agar tumhara formula in do lines se alag jawab de, to kuch chalane se pehle hi pata chal jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `h` aur `s`, phir `q`, phir ek line me `q` roll numbers.
- **Output:** `q` lines, har ek `hall seat`.
- **Niyam 1:** seats **hall-dar-hall** bharti hain: rolls `1..s` hall 1 me, rolls `s+1..2s` hall 2 me, aur aise hi.
- **Niyam 2:** hall aur seat dono **1 se shuru** hote hain. Ye zaroori hai: koi hall 0 ya seat 0 nahi hai.
- **Niyam 3 (constraints se):** `h · s` `10^10` ho sakta hai, isliye roll number `int` me shayad na aaye.

Lucknow aur help desk sajawat hain. Dhyaan do ki formula ko `h` ki zaroorat bhi nahi: ye sirf batata hai ki roll number kitna bada ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long hallOf(long long roll, long long s) {
    // which hall, counted from 1
}

long long seatOf(long long roll, long long s) {
    // which seat inside that hall, counted from 1
}
```

Andar ka code abhi nahi pata, par ye pata hai ki har function ek roll number aur hall ka size leta hai, aur ek number lautata hai.

### Roll numbers ke baare me sawaal

- Kya roll number 1 ho sakta hai? **Haan**. Wo hall 1, seat 1 hai.
- Kya ye theek `s`, `2s`, ... ho sakta hai? **Haan**. Ye har hall ki aakhri seats hain, khatarnak values.
- Ye kitna bada ho sakta hai? **10^10 tak.** Ye `2147483647` se zyada hai, isliye hum `long long` / `long` lete hain.
- Kya ek hi roll do baar poocha ja sakta hai? **Haan**. Hum har baar jawab dete hain.

### Output ke baare me sawaal

- Har sawaal ki ek line, poochhe gaye kram me.
- Har line me do numbers, pehle hall, dono 1 se.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle chhote examples haath se hal karo.** Maan lo `s = 40`.

```text
roll 1     ->  1 1
```

**Kyun ye example?** Ye sabse aasan case hai: bilkul pehla student. Koi bhi formula yahan hall 1, seat 1 dena chahiye.

```text
roll 40    ->  1 40
```

**Kyun ye example?** Ye ek hall ki aakhri seat hai, wo value jo zyaadatar pehli koshishon ko tod deti hai. Jawab abhi bhi hall 1 hai.

```text
roll 75    ->  2 35
```

**Kyun ye example?** Ye baad wale hall ke beech ka ek normal student hai, to ye dono numbers ek saath jaanchta hai: 40 students hall 1 bharte hain, aur 35 aur hume hall 2 ki seat 35 tak laate hain.

Chalo `s = 40` ke liye ek table banate hain, aur ye bhi likhte hain ki har ek se **pehle** kitne students baithte hain:

| roll | before it | hall | seat |
|---|---|---|---|
| 1 | 0 | 1 | 1 |
| 40 | 39 | 1 | 40 |
| 41 | 40 | 2 | 1 |
| 75 | 74 | 2 | 35 |

"before it" wala column dekho. `before / 40` se `0, 0, 1, 1` aata hai, jo hall minus 1 hai. `before % 40` se `0, 39, 0, 34` aata hai, jo seat minus 1 hai. Pattern table se aaya, andaaze se nahi.

Kuch observations:

- Roll se **pehle** ke students ginna 1-based roll ko 0-based ginti me badal deta hai: `before = roll - 1`.
- 0-based ginti ke saath bhaag aur remainder saaf kaam karte hain: poore halls `before / s` hain, baaki `before % s`.
- Ant me dono me 1 jodte hain, taaki wapas logon wale 1-based numbers aa jaayein.

### Brute force

Sabse seedha idea usher ki nakal karta hai: hall 1 se shuru karo, aur jab tak roll number ek poore hall se bada hai, us hall se aage badho aur `s` students ghatao.

```python
left = roll
hall = 1
while left > s:
    left -= s
    hall += 1
```

Jab loop rukta hai, `hall` hall hai aur `left` seat. Ye sahi hai, aur seema ko achhe se sambhalta hai: roll 40 ke liye `40 > 40` false hai, to ye hall 1, seat 40 par rehta hai. Par ek sawaal me `10^5` tak kadam lag sakte hain, aur `2·10^4` sawaal hain: lagbhag `2·10^9` kadam. Bahut dheema. Bhaag wahi chalna ek kadam me kar deta hai.

### Optimal

```python
before = roll - 1
hall = before // s + 1
seat = before % s + 1
```

Chalo `s = 40` ke saath roll 75 par haath se chalate hain, pehli line se:

- `before = 75 - 1 = 74`.
- `hall = 74 // 40 + 1 = 1 + 1 = 2`.
- `seat = 74 % 40 + 1 = 34 + 1 = 35`.

Aur khatarnak wale par, roll 40: `before = 39`, `hall = 39 // 40 + 1 = 1`, `seat = 39 % 40 + 1 = 40`. Dono sahi.

> **Note:** "0-based me badlo, bhaag do, wapas badlo" ek pattern hai jo tum baar-baar use karoge: grid ki rows aur columns, list ke pages, coach ki berths. Ise yaad rakho **minus 1, bhaag, plus 1** ki tarah.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `hall = roll / s + 1` aur `seat = roll % s + 1` likhte hain, shift chhod kar. Roll 75 par ye seat `75 % 40 + 1 = 36` deta hai, ek zyada, aur roll 40 par `40 / 40 + 1 = 2` aur `40 % 40 + 1 = 1`: hall 2, seat 1. Kuch log phir seat ko patch karte hain ("agar 0 hai to `s` kar do") par hall bhool jaate hain. **Seekh: seema ko patch mat karo; ginti ko shift karo taaki patch karne ko koi seema bache hi nahi.**

## Code likho

Agar examples aur formula ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya bhaag se **pehle** roll me se `1` ghataya? Haan.
- Kya hall aur seat **dono** me `1` wapas joda? Haan.
- Kya roll number 64-bit type me padha? Haan.
- Kya har sawaal ka jawab kram me diya? Loop `q` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam table me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek roll number ke saath chalte dekhte hain: usse pehle ke students, poore halls, aur seat.

[[visual:exam-hall-dry-run]]

### Time complexity kya hai?

Har sawaal ek bhaag aur ek remainder hai: har sawaal `O(1)`, to kul time complexity `O(q)` hai.

### Space complexity kya hai?

Roll numbers ke array aur output ke liye `O(q)`.

### Dilchasp observations

- Value `h` formula me kabhi nahi aati. Achhi aadat hai ye dekhna ki kaunse inputs jawab badalte hain aur kaunse sirf limits tay karte hain.
- Rolls `s, 2s, 3s, ...` hi wo hain jahan galat formula fail hota hai. Random tests inhe chhod sakte hain, isliye hamare tests jaan-boojh kar inhe nishana banate hain.
- Brute force aur formula har roll par mel khaate hain; chhote halls par brute force achha checker hai.

### Aam galtiyan

- `- 1` shift bhoolna, jisse hall ka aakhri student agle hall me chala jaata hai.
- Seat 0 ko `s` me patch karna par hall ek zyada chhod dena.
- 0-based numbers print karna (hall 0, seat 0).
- Roll number ko `int` me padhna, jo `2147483647` ke upar fail hota hai.

### Edge cases jo hamare tests jaanchte hain

Har hall me ek seat; sirf ek hall; har hall ki aakhri aur pehli seat; ek hi roll do baar; `int` ki seema ke aas-paas ke rolls; sabse bade centre ka pehla aur aakhri student.

### Interview follow-ups

- "Ab hall aur seat se roll number batao." Ulta: `(hall - 1) · s + seat`.
- "Har hall me seats ki ginti alag hai." Tab formula kaam nahi karta; seats ke running totals chahiye, jo baad ka chapter hai.

**Reflection naye idea ko purane se jodta hai: hall aur seat dhoondhna phir se bus rows wala idea hai, jab hum roll number ko "mujhse pehle ke students" me badal dete hain.**
