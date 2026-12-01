## Samasya

**`b` booths me se har booth `m` candidates ke votes bhejta hai. Overall winner print karo (sabse zyada total votes, tie par chhoti id), aur har candidate ne kitne booths jeete (us booth par sabse zyada votes, tie par chhoti id).**

```text
Input          Output
4 3            2
120 340 90     1 2 1
300 280 310
200 150 200
50 60 40
```

Booth 1 candidate 2 ko jaata hai, booth 2 candidate 3 ko, booth 3 me candidates 1 aur 3 ka tie hai aur wo candidate 1 ko jaata hai, aur booth 4 candidate 2 ko. Totals 670, 830 aur 640 hain, isliye candidate 2 overall jeetta hai.

## Samasya samjho

Turant code par mat koodo. Election wali story me bahut saare numbers hain aur "jeetne" ke do tareeke hain, aur sabse aam bug dono ko mila dena hai. Lesson wali aadat lagao: **input**, **output** aur **rules** nikaalo, aur baaki sab ko sajawat samjho.

> **Note:** Interview me kuch bhi plan karne se pehle har wo output likh lo jo problem maangta hai. Yahan do outputs hain, aur dono alag rule use karte hain. "Winner votes se, booth count booth leaders se" zor se bolna hal ka pehla kadam hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `b` aur `m`, phir `b` lines, har booth ki ek. Line `i` me `m` numbers: booth `i` par candidates 1 se `m` tak ke votes.
- **Output, line 1:** **overall winner** ki id.
- **Output, line 2:** `m` numbers: har candidate ke **jeete hue booths**, id ke kram me.
- **Rule 1:** overall winner ke paas **sabse zyada total votes** hain. Total matlab saare booths ka jod.
- **Rule 2:** booth wo candidate jeetta hai jiske **us booth par sabse zyada votes** hon.
- **Rule 3:** har **tie** **chhoti id** ko jaata hai: booth ke liye bhi aur overall result ke liye bhi.
- **Rule 4:** winner **votes se tay hota hai, booths se nahi**. Statement ye jaan-boojh kar kehta hai, kyunki koi candidate sabse zyada booths jeet kar bhi haar sakta hai.

Pune, Shivaji Nagar aur Mrs Deshpande sajawat hain. Zaroori shabd hain "sabse zyada total votes", "us booth par sabse zyada votes" aur "chhoti id".

Input ke numbers ek table banate hain: har booth ki ek row, har candidate ka ek column. Table ko row-dar-row padhne se hume ek baar me ek booth milta hai. Kisi candidate ka **total** uske **column** ka jod hai.

Koi logic likhne se pehle, chalo code ka dhaancha likhte hain jise hum bharenge:

```cpp
int leaderOf(const vector<long long>& a) {
    // index of the biggest value, the smaller index on a tie
}

void addBooth(vector<long long>& totals, vector<int>& won, const vector<long long>& row) {
    // add row into totals, and give this booth to its leader
}
```

Andar ka code abhi nahi pata. Par parameters dekho. `row` `const&` se aata hai: hum use sirf padhte hain. `totals` aur `won` `&` se aate hain: `addBooth` unhe **badalta** hai, aur wo badlaav `main` ko dikhna chahiye. Ye pichhle chapter ka passing rule hai, ek asli wajah ke liye use hota hua.

### Booths aur candidates ke baare me sawaal

- Kya sirf ek candidate ho sakta hai? **Haan**. Tab wahi har booth aur election jeetta hai.
- Kya sirf ek booth ho sakta hai? **Haan**.
- Table kitni badi ho sakti hai? **`b · m ≤ 2·10^5` numbers.** Ye 1 booth aur 200,000 candidates ho sakti hai, ya 200,000 booths aur 1 candidate, ya beech me kuch bhi.

### Votes ke baare me sawaal

- Kya koi ginti 0 ho sakti hai? **Haan**. Poore booth me sabke 0 votes ho sakte hain. Tab saare candidates barabar hain, aur candidate 1 wo booth jeetta hai.
- Ek ginti kitni badi ho sakti hai? **10^9 tak.** Ye `int` me aa jaati hai.
- Total kitna bada ho sakta hai? `2·10^5 × 10^9 = 2·10^14` tak. Ye `int` me **nahi** aata. Totals ke liye `long long` (C++) ya `long` (Java) chahiye.

> **Note:** Ek ginti `int` me aa jaati hai, par kai gintiyon ka jod nahi. Lesson ka rule hai sabse badi values guna karna: yahan booths ki ginti guna sabse badi ginti. Sirf 3 booths jinme 10^9 votes hon, wo bhi `int` ki lagbhag 2.1·10^9 wali limit paar kar dete hain.

### Output ke baare me sawaal

- Ids 1 se shuru hoti hain, par array indexes 0 se. Candidate `j + 1` box `j` me hai. Isliye hum `leaderOf(totals) + 1` print karte hain.
- Doosri line me saare `m` numbers hain, un candidates ke 0 bhi jo koi booth nahi jeete.
- Winner hamesha theek ek hota hai, kyunki tie id se tay hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle ek chhota example haath se hal karo.**

```text
4 3
120 340 90
300 280 310
200 150 200
50 60 40
```

**Kyun ye example?** Har candidate kam se kam ek booth jeetta hai, ek booth tie hai, aur totals itne paas hain ki hume sach me jodna padta hai. Ye pehla sample hai, kaagaz par karne layak chhota.

Booth leaders: row 1 me 340 sabse bada hai, to candidate 2. Row 2 me 310, to candidate 3. Row 3 me 200 do baar hai, candidates 1 aur 3 ke liye; chhoti id jeetti hai, to candidate 1. Row 4: 60, candidate 2. Jeete booths: `1 2 1`. Column ke jod: `120 + 300 + 200 + 50 = 670`, `340 + 280 + 150 + 60 = 830`, `90 + 310 + 200 + 40 = 640`. Winner: candidate 2.

```text
4 2
0 0
10 900
60 50
40 30
```

**Kyun ye example?** Ye jeetne ke dono tareekon ko alag karta hai. Candidate 1 3 booths jeetta hai (khaali wala tie rule se, aur do kareebi), par candidate 2 ke 980 votes hain 110 ke saamne. Winner candidate 2 hai, sirf 1 booth ke saath. Jo code winner booths se chunta hai wo yahan 1 print karta hai.

```text
3 2
1000000000 700000000
1000000000 700000000
1000000000 700000000
```

**Kyun ye example?** Ye type jaanchta hai. Totals `3·10^9` aur `2.1·10^9` hain. 64 bits me candidate 1 jeetta hai. 32 bits me pehla total ghoom kar negative number ban jaata hai, jabki doosra bas fit ho jaata hai, isliye `int` wala code candidate 2 bolta hai.

Haath se chalane ke liye hum pehla example lenge, kyunki usme booth tie hai aur har candidate kuch na kuch jeetta hai.

Kuch observations:

- "Is booth me aage kaun hai?" aur "totals me aage kaun hai?" do alag arrays par **ek hi sawaal** hain: sabse badi value ka index dhoondho, tie par chhota index. Ise ek hi baar likhna chahiye.
- Booth ka leader sirf uski apni row par tika hai. Use tay karne ke liye doosre booths nahi chahiye.
- Total ek chalta jod hai: 0 se shuru karo aur har booth padhte hi uski ginti jodo.
- To poori table rakhne ki zaroorat hi nahi. Ek baar me ek row kaafi hai, plus `m` size ke do arrays: `totals` aur `won`.

### Brute force

Sabse seedha idea rules ke shabdon ko follow karta hai. "Candidate `j` aage hai" ka matlab: har doosre candidate `k` ke votes kam hain, ya barabar hain aur id badi hai. Hum har jode `(j, k)` ke liye ye jaanch sakte hain.

```python
def leads(a, j):
    return all(a[k] < a[j] or (a[k] == a[j] and k > j) for k in range(len(a)) if k != j)
```

Saare booths store karo, har booth ke har candidate ke liye `leads` bulao, phir column totals banao aur un par bhi `leads` bulao. Ye sahi hai, aur tie rule theek waise likha hai jaise statement kehta hai, isliye chhote tests ke liye ye achha checker hai.

Par har `leads` call `O(m)` hai, aur hum use har booth me `m` baar bulate hain: har booth `O(m^2)`, kul `O(b · m^2)`. 1 booth aur 200,000 candidates ke saath ye `4·10^10` tulna hain. Bahut dheema.

### Optimal

Har candidate ko har doosre se milane ki zaroorat nahi. Array par ek walk kaafi hai: ab tak ki best value ka index rakho, aur use tabhi hilao jab kuch **strictly** bada dikhe.

```python
def leader_of(a):
    best = 0
    for j in range(1, len(a)):
        if a[j] > a[best]:
            best = j
    return best
```

Ye tie sahi kaise tay karta hai? Kyunki walk chhote index se bade index ki taraf jaata hai, aur jo value best ke sirf **barabar** ho wo `best` ko nahi hilati. To sabse badi value wala pehla index rehta hai, aur pehla index hi sabse chhoti id hai. **Tie rule `>` ke andar hi bana hua hai.**

Hum best **index** kyun rakhte hain, best **value** kyun nahi? Kyunki sawaal "kaun" poochhta hai, "kitne" nahi. Agar sirf sabse badi value rakhoge, to pata hoga ki kisi ko 340 votes mile, par kis candidate ko, ye nahi. Index se dono milte hain: value bas `a[best]` hai. Aur hum `best` ko index 0 se shuru karte hain, ek asli candidate, kisi banawati value jaise 0 votes se nahi. Asli element se shuru karna wahi aadat hai jo functions chapter me thi, jahan jawab kabhi 0 se shuru nahi hota tha kyunki scores negative ho sakte the. Yahan gintiyan negative nahi ho saktin, par jis booth me sabke 0 votes hon, wahan "best value = 0, best index = koi nahi" wali shuruaat ka koi leader hi nahi bachta.

Phir ek booth do chhote kadam hai:

```python
def add_booth(totals, won, row):
    for j in range(len(row)):
        totals[j] += row[j]
    leader = leader_of(row)
    won[leader] += 1
```

Aur `main` har booth ke liye ek baar `add_booth` bulata hai, phir `leader_of(totals) + 1` aur `won` print karta hai. Wahi `leader_of` dono sawaalon ka jawab deta hai.

Chalo pehle example par index 0 se shuru karke haath se chalate hain. `totals = [0, 0, 0]`, `won = [0, 0, 0]`.

- Booth 1, `row = [120, 340, 90]`. Totals `[120, 340, 90]` ban jaate hain. `leader_of`: `best = 0`; `j = 1`: `340 > 120`, to `best = 1`; `j = 2`: `90 > 340`? Nahi. Leader index 1 hai. `won = [0, 1, 0]`.
- Booth 2, `row = [300, 280, 310]`. Totals `[420, 620, 400]`. `best = 0`; `280 > 300`? Nahi; `310 > 300`? Haan, `best = 2`. `won = [0, 1, 1]`.
- Booth 3, `row = [200, 150, 200]`. Totals `[620, 770, 600]`. `best = 0`; `150 > 200`? Nahi; `200 > 200`? **Nahi**, to `best` 0 hi rehta hai. `won = [1, 1, 1]`.
- Booth 4, `row = [50, 60, 40]`. Totals `[670, 830, 640]`. `best = 0`; `60 > 50`? Haan, `best = 1`; `40 > 60`? Nahi. `won = [1, 2, 1]`.
- Overall: `leader_of([670, 830, 640])` index 1 hai, to hum `2` print karte hain, phir `1 2 1`.

> **Note:** Booth 3 par dheere chalo. `>` ki jagah `>=` hota, to barabar 200 par `best` index 2 par chala jaata, aur booth candidate 3 ko milta. Ek character tay karta hai ki tie kaun jeetega, isliye comparison likhte waqt tie rule zor se bolo.

Ek galat raasta jo dekhna chahiye: `won` ginne ke baad `leader_of(won) + 1` print karne ka mann karta hai, "jisne sabse zyada booths jeete". Doosre example par ye 1 print karta hai, par candidate 2 ke 980 votes hain 110 ke saamne. **Seekh: jab story me jeetne ke do paimaane hon, to likh lo ki kaunsa output kaunsa paimaana use karta hai, aur code ko us note se milao.**

Doosra galat raasta, zyada chupchaap: `int totals[m]`. Chhoti gintiyon wale har test pass hote hain. Phir teesra example aata hai, pehla total ghoom kar `-1294967296` ban jaata hai, aur candidate 2 "jeet" jaata hai. **Seekh: ek value fit ho sakti hai jabki kai values ka jod nahi. Type jod ke liye chuno, ek input number ke liye nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `leaderOf` index 0 se shuru hota hai aur `>` se, strictly, milata hai? Haan.
- Kya `leaderOf` size 1 ke array par chalta hai? Haan: loop nahi chalta, aur wo 0 lautata hai.
- Kya `totals` `long long` / `long` hain? Haan.
- Kya `totals` aur `won` `addBooth` me reference se aate hain, taaki `main` badlaav dekhe? C++ me hum `&` dete hain; Java me arrays references hain; Python aur JavaScript me lists share hoti hain.
- Kya hum id, `leaderOf(totals) + 1`, print karte hain, index nahi?
- Kya hum saare `m` booth counts print karte hain, 0 samet?

[[code-tabs]]

Dekho har function kitna chhota hai. Asli kaam sochne me tha: ye dekhna ki dono sawaal ek hi `leaderOf` hain, aur tie rule ek `>` me rehta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko booth-dar-booth chalte dekhte hain: har booth ka leader, jeete booths, chalte totals, aur aakhri winner.

[[visual:booth-results-dry-run]]

### Time complexity kya hai?

Har booth `O(m)` ka hai: ek loop row ko totals me jodta hai, aur `leaderOf` row par ek baar chalta hai. `b` booths ke saath ye `O(b · m)` hai. Aakhri `leaderOf(totals)` `O(m)` jodta hai. To Time complexity `O(b · m)` hai, input ka size, jo sabse achha mumkin hai: har ginti kam se kam ek baar padhni hi padegi.

### Space complexity kya hai?

`O(m)` extra: arrays `totals`, `won` aur ek `row`. Hum poori table kabhi store nahi karte.

### Dilchasp observations

- Ek function, do kaam. `leaderOf` har booth aur poora election dono tay karta hai. Ise ek baar likhne ka matlab tie rule ek baar likha gaya, to wo ek jagah sahi aur doosri jagah galat nahi ho sakta.
- Tie rule ko apna alag `if` nahi chahiye tha. Baayen se daayen chalna aur sirf `>` par hilna muft me "tie par sabse chhota index" deta hai. `>=` ke saath ye muft me "tie par sabse bada index" deta. Walk ki disha aur comparison ki strictness milkar rule tay karte hain.
- Reference se passing hi `addBooth` ko chhota function banne deta hai. Iske bina `addBooth` ko do arrays lautane padte.
- Ek baar me ek row padhne se memory `O(m)` rehti hai, tab bhi jab table me 200,000 numbers hon.
- Brute force ne tie rule shabd-dar-shabd likha. Isse wo dheema hai, par us par bharosa karna bahut aasan hai, aur checker ko theek aisa hi hona chahiye.

### Aam galtiyan

- Overall winner ko total votes ki jagah jeete booths se chunna.
- `leaderOf` me `>=` lagana, jo har tie badi id ko bhej deta hai.
- Totals ko `int` me rakhna.
- Id ki jagah index print karna, jisse har jawab 1 chhota aata hai.
- Index 0 ki jagah kisi banawati best value se shuru karna, jisse jis booth me sabke 0 votes hon uska koi leader hi nahi bachta.

### Edge cases jo hamare tests jaanchte hain

Har booth khaali; overall tie; ek hi candidate; beech me tie wala ek hi booth; zyada booths par kam votes; `3·10^9` bamuqabla `2.1·10^9` wale totals; aakhri candidate ka sab kuch jeetna; 200,000 candidates wala ek booth; ek candidate wale 200,000 booths; aur ties se bhari badi tables.

### Interview follow-ups

- "Agar booths live aayen, ek-ek karke, aur har ek ke baad current leader batana ho to?" `addBooth` pehle se chalte totals rakhta hai, to har booth ke baad `leaderOf(totals)` bulao. Ye har booth `O(m)` hai; kisi smart structure se ye tez ho sakta hai, jo aage ka topic hai.
- "Agar tie us candidate ko jaana chahiye jo total tak pehle pahuncha to?" Tab yaad rakhna padega ki har total kab bana, aur seedha baayen-se-daayen wala rule kaafi nahi.
- "Doosre number par kaun aaya?" Walk ke dauraan ek doosra best index rakho, aur tie ke baare me phir socho.

**Reflection naye idea ko purane se jodta hai: functions chapter ka "kuch numbers me sabse bada" array par `leaderOf` ban gaya, aur wahi chhota function, sahi arrays reference se paakar, election ke dono sawaalon ka jawab de gaya.**
