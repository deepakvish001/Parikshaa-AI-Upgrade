## Samasya

**Har gaanv me `n` kuon ki gehraaiyan aur ek pipe ki lambaai `d` hai. Alag kuon ke un jodon `i < j` ko gino jinki gehraaiyon ka jod theek `d` hai. Gaanv alag-alag hain.**

```text
Input          Output
2              2
4 10           3
3 7 5 5
3 4
2 2 2
```

Pehle gaanv me `3 + 7 = 10` aur `5 + 5 = 10`: do jode. Ek akela 5 khud se joda nahi banata. Doosre gaanv me teen me se har do kuen `2 + 2 = 4` banate hain: teen jode.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Do ishaare: gehraaiyan **`10^6` tak** ke poore numbers hain, itni chhoti range ki har value ka ek box ban sake, aur **bahut saare gaanv** hain, har ek naye sire se. Doosra ishaara reset ke baare me chetaavni hai, jo kisi bhi mistake diary ki sabse aam entry hai.

Chalo statement ko uske **key hisson** me todte hain:

- Joda **do alag kuen** hain, `i < j`. Kuaan kabhi khud se joda nahi banata, tab bhi jab `depth + depth = d` ho.
- **Same gehraai** wale do kuen bhi alag kuen hain. `2 2 2` me teen jode hain.
- Ek kuaan **kai jodon** me ho sakta hai.
- Har gaanv ke **apne** kuen aur apna `d` hai. Kuch aage nahi jaata.
- Ginti **bahut badi** ho sakti hai.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read t
    // for each village: read n and d, read the n depths
    //     count the pairs i < j with depth[i] + depth[j] == d
    //     print the count
    //     make sure the next village starts clean
    return 0;
}
```

### Gaanvon ke baare me sawaal

- Kitne gaanv? **`2·10^4` tak.**
- Kul kitne kuen? Saare gaanvon ke `n` ka **jod** zyada se zyada `2·10^5` hai. To jab gaanv bahut hon, zyaadatar chhote hote hain.
- Kya ek gaanv me ek kuaan ho sakta hai? **Haan**, aur tab jawab 0 hai.

### Gehraaiyon aur `d` ke baare me sawaal

- Gehraai ki range? **0 se `10^6`.** 0 gehraai allowed hai (maan lo ek dhaka hua gaddha).
- Kya gehraaiyan dohra sakti hain? **Haan**, aksar.
- `d` ki range? **0 se `2·10^6`.** To `d - depth` **negative** ho sakta hai, ya **`10^6` se bada**. Dono me se koi bhi asli gehraai nahi ho sakti.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? Agar saare `2·10^5` kuon ki gehraai 0 ho aur `d = 0`, to har joda kaam karta hai: `2·10^5 · (2·10^5 - 1) / 2`, lagbhag `2·10^10`. **Ye `int` me nahi aata**, isliye ginti `long long` (Java `long`) hai.
- Kya 0 sambhav jawab hai? **Haan**, jab koi joda kaam na kare.

> **Note:** Sabse bada jawab sabse boring input se aata hai: sab barabar. Jab jaancho ki ginti overflow karti hai ya nahi, to pehle "saari values same" aazmao.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
d = 10:  3 7 5 5   ->  2
```

**Kyun ye example?** Isme alag gehraaiyon ka ek joda (3 aur 7) aur barabar gehraaiyon ka ek joda (5 aur 5) hai. Ye ek 5 ko khud se jodne ka lalach bhi deta hai.

```text
d = 4:  2 2 2   ->  3
```

**Kyun ye example?** Har kuen ki gehraai same hai, jo theek `d / 2` hai. Jode hain (1, 2), (1, 3) aur (2, 3). Ye jaanchta hai ki barabar gehraaiyan alag kuen ginti hain, par kabhi kuaan khud ke saath nahi.

```text
d = 2000000:  1000000 1000000 999999   ->  1
```

**Kyun ye example?** Sabse badi values. 999999 wale kuen ka saathi 1000001 ka hona chahiye, jo sabse badi sambhav gehraai ke paar hai. Count array ko wahan padha nahi jaana chahiye.

Haath se chalane ke liye hum pehle do examples, yaani pehla sample, lenge.

Kuch observations:

- Gehraai `x` wale kuen ke saathi ki gehraai **theek `d - x`** honi chahiye. Ek number, range nahi.
- To har kuen ke liye sawaal hai: **kitne doosre kuon ki gehraai `d - x` hai?** Ye frequency chapter ka count array wala sawaal hai.
- `i < j` paane aur `i = j` kabhi na paane ke liye, har kuen ko sirf **peeche** dekhne do: usse pehle wale kuon ko. Tab har joda theek ek baar milta hai, apne doosre kuen se.
- Har gaanv ki shuruaat me count array **khaali** hona chahiye.

### Brute force

Statement khud ek plan hai: har joda `i < j` aazmao.

```python
ans = 0
for i in range(n):
    for j in range(i + 1, n):
        if depths[i] + depths[j] == d:
            ans += 1
```

Ye sahi hai, aur `j` ko `i + 1` se shuru karna muft me `i < j` deta hai. Chhote tests ke liye ye perfect checker hai. Par `2·10^5` kuon ka ek gaanv matlab lagbhag `2·10^10` jode: bahut dheema.

### Optimal

Chalo observations use karte hain. Kuon par baayen se daayen chalo, aur `cnt[v]` rakho: gehraai `v` ke kitne kuen hum **pehle hi paar** kar chuke. Kuaan `x` par:

1. Pehle wale kuon me `x` ke saathi gehraai `d - x` ke `cnt[d - x]` kuen hain. Use jawab me jodo, agar `d - x` asli gehraai ho (0 aur `10^6` ke beech).
2. Phir `x` ko khud ginti me jodo: `cnt[x] += 1`.

In do kadmon ka kram hi poori chaal hai. Kyunki hum jodne se **pehle** dekhte hain, koi kuaan kabhi apna saathi nahi banta, aur har joda ek baar gina jaata hai, jab uska baad wala kuaan aata hai.

```python
ans = 0
for x in depths:
    need = d - x
    if 0 <= need <= MAX_DEPTH:
        ans += cnt[need]
    cnt[x] += 1
```

Chalo pehle gaanv, `3 7 5 5` aur `d = 10`, par ise haath se chalate hain, index 0 se. `cnt` shuru me poora zero hai.

- Kuaan 0, gehraai 3: `need = 10 - 3 = 7`, `cnt[7] = 0`. `ans = 0`. Phir `cnt[3] = 1`.
- Kuaan 1, gehraai 7: `need = 3`, `cnt[3] = 1`. `ans = 1`: joda (3, 7). Phir `cnt[7] = 1`.
- Kuaan 2, gehraai 5: `need = 5`, `cnt[5] = 0`. Ye kuaan abhi ginti me nahi hai, isliye khud se joda nahi banata. `ans = 1`. Phir `cnt[5] = 1`.
- Kuaan 3, gehraai 5: `need = 5`, `cnt[5] = 1`. `ans = 2`: joda (5, 5). Phir `cnt[5] = 2`.

Jawab 2 hai. Aur doosra gaanv, `2 2 2` aur `d = 4`, reset ke baad:

- Kuaan 0: `need = 2`, `cnt[2] = 0`, `ans = 0`, `cnt[2] = 1`.
- Kuaan 1: `need = 2`, `cnt[2] = 1`, `ans = 1`, `cnt[2] = 2`.
- Kuaan 2: `need = 2`, `cnt[2] = 2`, `ans = 3`, `cnt[2] = 3`.

Jawab 3 hai: kuaan 1 ko ek saathi mila, kuaan 2 ko do. Dono jawab expected output se milte hain.

Ab **reset**. Ek gaanv ke baad `cnt` me abhi bhi uske kuen hain. Agar hum use saaf karna bhool jaayein, to pehle gaanv ke 3, 7, 5 aur 5 doosre gaanv me bhi "pehle wale kuen" hain. Par `2·10^4` gaanvon me se har ek ke liye **saare** `10^6 + 1` boxes saaf karna `2·10^10` writes hain, bahut dheema. Raasta: ek gaanv sirf apni gehraaiyon ke boxes chhoota hai, isliye hum **sirf unhe** saaf karte hain:

```python
for x in depths:
    cnt[x] = 0
```

Iski keemat har gaanv ke liye `n` hai, utni hi jitni use padhne ki. Saare gaanvon par ye zyada se zyada `2·10^5` hai.

> **Note:** "Sirf wahi reset karo jo chhua" ek aadat hai jo mistake diary me "reset bhool gaya" ke paas likhne laayak hai. Pehli entry galat jawab theek karti hai, doosri wo time limit theek karti hai jo pehle sudhaar se aa sakti hai.

Chalo jo mila uska recap karte hain:

1. `x` ka saathi theek `d - x` hai.
2. **Pehle wale** kuon ka count array "kitne saathi" ka jawab `O(1)` me deta hai.
3. Pehle dekho, phir jodo: isse `i < j` milta hai aur khud se jode nahi.
4. `0..10^6` ke bahar ke saathi chhod do.
5. Har gaanv ke baad sirf chhue hue boxes saaf karo.
6. Jawab 64-bit hai.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: pehle sab gino, phir aadha karo.** Ek swabhaavik idea: `cnt` ko saare kuon se bharo, phir har kuen ke liye `cnt[d - x]` jodo, aur 2 se bhaag do kyunki har joda do baar mila. Ye lagbhag kaam karta hai. Par jab `x + x = d` ho, to kuaan `cnt` me **khud ko** paata hai. `3 7 5 5` me har 5 do 5 paata hai, to total `1 + 1 + 2 + 2 = 6` hai, aur `6 / 2 = 3`, 2 ki jagah. **Seekh: jab joda dono siron se gina jaaye, to ye bhi poochho ki kya ek item khud se joda bana sakta hai.**

**Galat raasta 2: kuen ko chhodna par aadha na karna.** Khud wala match ghataane se galat raasta 1 theek hota hai, par agar bhaag dena bhool jaayein, to har joda abhi bhi do baar gina jaata hai: `3 7 5 5` se 4 milta hai. **Seekh: ek baar tay karo ki joda kaise milta hai (yahan: apne doosre kuen se) aur use ek example par haath se jaancho.**

**Galat raasta 3: reset nahi.** Count array global hai, aur reset ke bina doosra gaanv pehle gaanv ke kuen dekhta hai. Pehle sample par isse sanyog se koi nuksaan nahi hota, kyunki `d = 4` ke liye 3, 7 aur 5, 2 ke saathi nahi hain. Par agar doosra gaanv `5 5` hota `d = 10` ke saath, to purane do 5 bhi saathi gine jaate, aur jawab 1 ki jagah 5 hota. **Seekh: har per-test structure har test me reset karo, ya naya banao.**

**Galat raasta 4: poora array reset karna.** Isse galat raasta 3 theek hota hai aur time limit ki samasya aa jaati hai. Python me `2·10^4` gaanvon me se har ek ke liye `10^6` boxes par loop kabhi time me khatam nahi hota. Har gaanv me `cnt = [0] * 1000001` bhi `2·10^4` bade allocations hain. **Seekh: reset ki keemat test ke size ke barabar ho, array ke size ke nahi.**

**Galat raasta 5: bina check ke `cnt[d - x]` padhna.** `d = 2000000` aur `x = 999999` ke liye `d - x = 1000001`, aakhir se ek aage. Java exception phenkta hai, aur C++ me ye undefined behaviour hai. `d = 3` aur `x = 7` ke liye index negative hai. Dono checks chahiye.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cnt` gehraai `10^6` ke liye kaafi bada hai? Haan: `10^6 + 1` boxes, **ek baar** bana, gaanv wale loop ke bahar.
- Kya lookup `cnt[x] += 1` se **pehle** hota hai? Haan.
- Kya `cnt[need]` padhne se pehle `need` ko `0 ≤ need ≤ 10^6` ke liye jaancha jaata hai? Haan.
- Kya jawab `long long` / `long` hai? Haan, aur `need` bhi, kyunki `d - x` `2·10^6` tak ke `d` ke saath nikalta hai.
- Kya har gaanv ke baad sirf chhue hue boxes saaf hote hain? Haan, us gaanv ki gehraaiyon par ek loop se.
- Kya output ek baar banta hai aur aakhir me print hota hai? Haan, `2·10^4` lines.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: har kuaan pehle poochhta hai ki pehle wale kitne kuen uske saathi hain, phir ginti me judta hai.

[[visual:village-well-depths-dry-run]]

### Time complexity kya hai?

Har kuaan ek lookup aur ek jod hai, aur reset ke liye ek aur kadam: har gaanv `O(n)`. Time complexity `O(sum of n)` hai, zyada se zyada lagbhag `4·10^5` kadam, plus array ek baar banana, `O(10^6)`.

### Space complexity kya hai?

Count array ke liye `O(10^6)`, `int` ke lagbhag 4 MB, aur ek gaanv ki gehraaiyon ke liye `O(n)`.

### Dilchasp observations

- "Sirf peeche dekho" ne jode ke sawaal ko ek item ke sawaal me badal diya: har item ke liye, kitne **pehle wale** items usse fit hote hain? Ye idea kai pair-counting problems me laut kar aata hai.
- Count array gaanv ke darwaaze ke register jaisa hai: har kuaan pehle se sign kiye hue kuon me saathi dhoondhne ke baad sign karta hai.
- Chhue boxes wala reset muft hai, kyunki hum gehraaiyon par pehle se chalte hain. Ye gehraaiyon ki list ko hi saaf karne wale boxes ki list ki tarah use karta hai.
- "Saare kuen barabar aur `d` us gehraai ka dugna" ka jawab `n · (n - 1) / 2` hai, saare jodon ki ginti, jo sabse bada sambhav jawab bhi hai.

> **Note:** Agar koi concept baar-baar phisle, to use sikhao. Kisi dost ko, ya notebook ko, samjhaao ki `3 7 5 5` se 2 kyun aata hai, 3 kyun nahi. Agar tum bata sako ki lookup jodne se pehle kyun aata hai, to ye pattern tumhara hai.

### Aam galtiyan

- `2x = d` hone par kuen ko apna saathi ginna.
- Har joda do baar ginna.
- Gaanvon ke beech reset bhoolna.
- Har gaanv ke liye saare `10^6 + 1` boxes reset karna.
- Ye jaanche bina `cnt[d - x]` padhna ki `d - x` 0 aur `10^6` ke beech hai.
- `int` jawab, jo bahut saari barabar gehraaiyon par overflow karta hai.

### Hum khud kaise test karein?

Double loop perfect checker hai. **Chhoti range** ki gehraaiyon, jaise 0 se 5, wale bahut saare chhote random gaanv banao, taaki barabar gehraaiyan aur `d = 2x` har waqt hon, aur ek input me kai gaanv rakho taaki chhoota reset dikhe. Dono outputs line-dar-line milao. Phir 10 kuon wale `2·10^4` gaanvon ka ek input aazmao, aur time dekho: poora reset turant dikh jaata hai.

### Hamare tests kin edge cases ko jaanchte hain

Ek akela kuaan, saari gehraaiyan barabar aur `d` gehraai ka dugna, zero gehraaiyon ke saath `d = 0`, odd `d` taaki koi kuaan apna saathi na ho sake, `10^6` ke paar aur 0 se neeche ke saathi, `10^6` ke paas gehraaiyan aur `2·10^6` ke paas `d`, aise gaanv jahan koi joda kaam nahi karta, ek input me `2·10^4` chhote gaanv, aur ek bada gaanv jiska jawab `2^31` ke paar jaata hai.

### Interview follow-ups

- "Un jodon ko gino jinki gehraaiyon ka **fark** theek `d` hai." Pehle wale kuon me `x` ka saathi `x - d` ya `x + d` hai; dono dekho (`d = 0` ho to ek baar).
- "Ginti nahi, ek aisa joda print karo." Jab `cnt[d - x] > 0` ho, to har gehraai ke aakhri kuen ka index rakho aur use `i` ke saath print karo.
- "Gehraaiyan `10^9` tak jaati hain." Count array bahut bada hai. Ek copy sort karo aur two pointers use karo, ya hash map, dono aage ke stages se.
- "Teen kuon `i < j < k` ko gino jinki gehraaiyon ka jod `d` ho." Pehla kuaan `i` tay karo, aur uske baad ke jode target `d - depth[i]` ke saath isi tareeke se gino: `O(n^3)` ki jagah `O(n^2)`.

**Reflection naye idea ko purane se jodta hai: frequency chapter ka count array, update se pehle padha gaya, har joda theek ek baar ginta hai, aur kai-test problems ka reset niyam, sirf chhue boxes par, use tez rakhta hai.**
