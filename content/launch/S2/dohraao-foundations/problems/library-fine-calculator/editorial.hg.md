## Samasya

**Har loan ki ek issue date aur ek return date `DD-MM-YYYY` me hai. Pehle 14 din muft hain, din 15 se 30 tak har din ₹2, aur din 31 se aage har din ₹5. Leap years ke saath dono dates ke beech ke din gino, aur har loan ka fine print karo.**

```text
Input                    Output
4                        0
01-03-2024 10-03-2024    10
01-03-2024 20-03-2024    107
20-02-2024 05-04-2024    0
15-01-2024 29-01-2024
```

Pehli kitaab 9 din rakhi gayi, muft 14 ke andar. Doosri 19 din rakhi gayi: ₹2 par 5 late din matlab ₹10. Teesri 45 din rakhi gayi kyunki February 2024 me 29 din hain: ₹2 par 16 din aur ₹5 par 15 din, `32 + 75 = 107`. Aakhri theek 14 din rakhi gayi, isliye muft hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Ye asal me **do** chhote problems jude hue hain: "do dates ke beech kitne din?" aur "itne dinon ka fine kya?". Jab kahani me do sawaal hon, to do functions ka plan banao.

Chalo statement ko uske **key hisson** me todte hain:

- Loan ke din issue date **se** return date **tak** gine jaate hain. Issue wala din borrowed din **nahi** hai: `01-03` se `10-03` 9 din hai. Ye zaroori hai.
- Din 1 se 14 **muft** hain.
- Din 15 se 30 tak har din **₹2**. Ye **16 din** hain, 15 nahi.
- Din 31 se aage har din **₹5**.
- Leap year me February me **29 din** hote hain.
- `t` alag loans hain.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int dayNumber(string date) {
    // the number of days from 01-01-2000 to this date
}

int fineFor(int borrowed) {
    // 14 free days, then 2 rupees for days 15..30, then 5 rupees a day
}

int main() {
    // read t
    // for each loan: borrowed = dayNumber(return) - dayNumber(issue)
    //     print fineFor(borrowed)
    return 0;
}
```

Andar ka code abhi nahi pata, par dhaancha hi problem ko do hisson me baant deta hai.

### Loans ke baare me sawaal

- Kitne? **`2·10^4` tak.**
- Kya kitaab issue wale din hi wapas aa sakti hai? **Haan**: 0 din, koi fine nahi.
- Kya loan mahine ke aakhir, saal ke aakhir, ya 29 February ke paar ja sakta hai? **Haan**, teeno.

### Dates ke baare me sawaal

- Format kya hai? Hamesha **`DD-MM-YYYY`**, shuru ke zeros ke saath: `05-04-2024`.
- Kaunse saal? **2000 se 2099.** Is range me saal tabhi leap year hai jab wo 4 se bhaag ho. Poora niyam ye bhi kehta hai "jab 100 se bhaag ho to nahi, jab tak 400 se bhaag na ho", aur 2000 use paas karta hai, isliye poora niyam yahan same jawab deta hai.
- Kya har date asli hai? **Haan**, `31-04` jaisi koi date nahi. Aur return date kabhi issue date se pehle nahi hoti.
- Sabse lamba loan kaunsa? `01-01-2000` se `31-12-2099` tak: **36524 din**.

### Fine ke baare me sawaal

- Sabse bada fine: `36524 - 14 = 36510` late din, to `16 · 2 + 36494 · 5 = 182502` rupees. Ye aaraam se `int` me aata hai.
- Har loan ka ek number, input ke kram me.

> **Note:** Code se pehle fine ka niyam ek table ki tarah likho: "din 1–14: 0, din 15–30: 2, din 31+: 5". Phir beech wale hisse ki rows gino: `30 - 15 + 1 = 16`. Range ke din ginna hi wo jagah hai jahan off-by-one bugs paida hote hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
01-03-2024 20-03-2024   ->  19 days  ->  5 late days * 2  =  10
```

**Kyun ye example?** Ye ek hi mahine ke andar hai, isliye din bas `20 - 1 = 19` hain. Fine ka sirf ₹2 wala hissa use hota hai.

```text
20-02-2024 05-04-2024   ->  45 days  ->  16 * 2 + 15 * 5  =  107
```

**Kyun ye example?** Ye ek 29 February aur do mahinon ke aakhir paar karta hai, aur dono keematein use karta hai. Leap din ke bina jawab 102 hota.

```text
15-01-2024 29-01-2024   ->  14 days  ->  0
```

**Kyun ye example?** Theek 14 din: aakhri muft din. Issue wale din ko borrowed din ginne se ye 15 din aur ₹2 ka fine ban jaata.

Dinon ki ginti haath se chalane ke liye hum leap year wala example lenge, kyunki isi me calendar maayne rakhta hai.

Kuch observations:

- Fine **sirf dinon ki ginti** par nirbhar hai, dates par nahi. To din mil jaane ke baad fine ek chhota formula hai.
- Do dates ghatana mushkil hai, par **do numbers ghatana aasaan** hai. Agar har date ko ek number mile, "kisi tay shuruaati din se kitne din", to loan bas fark hai.
- Tay shuruaati din har date se pehle ka koi bhi din ho sakta hai. Yahan `01-01-2000` swabhaavik hai.
- `01-01-2000` se kisi date tak ke din ginne ke liye, usse pehle ke poore saal jodo, phir uske apne saal me usse pehle ke poore mahine, phir uske apne mahine me usse pehle ke din.

### Brute force

Kahani ek plan sujhaati hai: issue date se shuru karo aur return date tak calendar par ek-ek din chalo. Har kadam us din ka fine jodta hai: din 1 se 14 ke liye 0, din 15 se 30 ke liye ₹2, uske baad ₹5.

```python
while (y, m, d) < end:
    d += 1
    if d > month_length(m, y):
        d, m = 1, m + 1
        if m > 12:
            m, y = 1, y + 1
    day += 1
    if day > 30:
        fine += 5
    elif day > 14:
        fine += 2
```

Ye sahi hai, aur achha checker hai, kyunki har kadam par bharosa karna aasaan hai. Par ek loan 36524 din chal sakta hai, aur `2·10^4` loans ke saath ye `7·10^8` kadam tak hai: bahut dheema.

### Optimal

Chalo observations use karte hain. Pehle **day number**:

```python
def day_number(text):
    dd, mm, yyyy = int(text[0:2]), int(text[3:5]), int(text[6:10])
    days = 0
    for y in range(2000, yyyy):
        days += 366 if is_leap(y) else 365
    for m in range(1, mm):
        days += MONTH_DAYS[m - 1]
        if m == 2 and is_leap(yyyy):
            days += 1
    return days + dd - 1
```

Teen hisse: `yyyy` se pehle ke saal, `yyyy` me `mm` se pehle ke mahine (leap din sirf tab jodna jab **is** saal ka February unme se ek ho), aur maujooda mahine ke `dd - 1` din. To `01-01-2000` ko 0 milta hai aur `02-01-2000` ko 1.

Phir **fine**, ek tukdon wala formula:

```python
def fine_for(borrowed):
    late = borrowed - 14
    if late <= 0:
        return 0
    cheap = min(late, 16)
    return 2 * cheap + 5 * (late - cheap)
```

Pehle 16 late din saste wale hain (din 15 se 30); unke baad har late din 5 ka hai. Aur loan hai `borrowed = day_number(return) - day_number(issue)`.

Chalo `20-02-2024 05-04-2024` par ise haath se chalate hain, issue date se shuru karke.

**`day_number("20-02-2024")`:**

- Saal 2000 se 2023: 24 saal. Unme leap years 2000, 2004, 2008, 2012, 2016 aur 2020 hain, chhe. To `24 · 365 + 6 = 8766` din.
- 2024 me February se pehle ke mahine: January, 31 din. Total `8797`.
- 20 taareekh se pehle ke din: 19. Total `8816`.

**`day_number("05-04-2024")`:**

- Saalon ke wahi 8766 din.
- April se pehle ke mahine: January 31, February 28 + 1 (2024 leap year hai), March 31. Ye 91 hain. Total `8857`.
- 5 taareekh se pehle ke din: 4. Total `8861`.

To `borrowed = 8861 - 8816 = 45` din. Ab fine: `late = 45 - 14 = 31`, `cheap = min(31, 16) = 16`, fine `= 2 · 16 + 5 · (31 - 16) = 32 + 75 = 107`. Yahi expected jawab hai.

Aasaan loan `01-03-2024 20-03-2024` par ek sanity check: dono dates ke saal aur mahine same hain, isliye `borrowed = (20 - 1) - (1 - 1) = 19`, aur fine `2 · 5 = 10` hai.

> **Note:** Dhyaan do ki `dd - 1` ka `- 1` do day numbers ghataane par kat jaata hai. `01-01-2000` ko din 0 chunna bhi. Sirf **fark** maayne rakhta hai, isliye koi bhi tay shuruaat chalti hai, bas dono dates ek hi use karein.

Chalo jo mila uska recap karte hain:

1. Day number har date ko "`01-01-2000` se kitne din" me badal deta hai.
2. Loan do day numbers ka fark hai, jo issue wale din ko pehle se chhod deta hai.
3. Fine 14 din tak 0 hai, phir agle 16 dinon me har ek ka 2, phir uske baad har din 5.
4. Leap year ek din jodta hai, sirf us saal ke February me.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: leap years nahi.** Agar har saal 365 din ka ho aur February hamesha 28 ka, to teesra loan 44 din ka hai, aur fine 107 ki jagah `32 + 5 · 14 = 102` hai. Jo bhi loan 29 February ko dhakta hai wo ek din chhota padta hai. **Seekh: dates khaas cases se bhari hain; function likhne se pehle unki list banao (mahinon ki lambaai, leap years).**

**Galat raasta 2: issue wala din ginna.** `return - issue + 1` likhna swabhaavik lagta hai, kyunki "1 se 10 tak" 10 din jaisa sunai deta hai. Par statement 9 kehta hai. Chautha loan 15 din ka ban jaata hai aur kuch nahi ki jagah ₹2 deta hai. **Seekh: jab din, raatein ya fence posts gino, to niyam ko statement ke sabse chhote example par jaancho.**

**Galat raasta 3: din 15 se ₹5.** Kuch hal har late din ke liye `5 · late` lete hain. Tab doosra loan ₹10 ki jagah ₹25 deta hai. **Seekh: tukdon wale niyam ko har tukda chahiye. Har tukde me ek value test karo.**

**Galat raasta 4: 16 ki jagah 15 saste din.** "Din 15 se 30" `30 - 15 + 1 = 16` din hain. `min(late, 15)` ke saath 30 din ka loan `2 · 16 = 32` ki jagah `2 · 15 + 5 · 1 = 35` deta hai. Hamare tests me theek 29, 30, 31 aur 32 din ke loans hain.

**Galat raasta 5: leap din galat jagah.** Agar saal leap year ho to maujooda saal ka 29 February hamesha jod dena, January ki date ke liye bhi, January ki date ko ek din zyada deta hai. Leap din sirf February ke **baad** ki dates ka hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `day_number` 2000 se `yyyy - 1` tak ke saal jodta hai, `yyyy` tak nahi? Haan.
- Kya leap din sirf tab judta hai jab February `mm` se **pehle** ke mahinon me ho? Haan: mahine wale loop ke andar `m == 2 && isLeap(yyyy)`.
- Kya `borrowed` seedha fark hai, bina `+ 1` ke? Haan.
- Kya sasta hissa `min(late, 16)` hai? Haan, 16 din.
- Kya date position se kaati jaati hai? Haan: characters 0–1 din hain, 3–4 mahina aur 6–9 saal: C++ me `substr`, Java me `substring`, Python me slices. C me `scanf("%d-%d-%d", ...)` dashes ke aas-paas ke teeno numbers padhta hai.
- Kya `int` sab rakh leta hai? Haan, sabse bada day number 36524 hai aur sabse bada fine 182502.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: har loan ki dinon ki ginti, phir uska fine.

[[visual:library-fine-calculator-dry-run]]

### Time complexity kya hai?

Har `day_number` call zyada se zyada 99 saal aur 11 mahinon par chalti hai, isliye har date `O(100)` hai. Har loan ki do dates ke saath Time complexity `O(t · 112)` hai, `2·10^4` loans ke liye lagbhag `4.5·10^6` simple kadam. Har 1 January ka day number ek baar pehle se nikaal lene se ye har date `O(12)` ho jaata, par iski zaroorat nahi.

### Space complexity kya hai?

`O(1)`: 12 mahinon ki lambaai ki ek table aur kuch numbers. Loans ka jawab ek-ek karke diya jaata hai.

### Dilchasp observations

- **Day number** wahi chaal hai jo railway problem me `HH:MM` ko minutes me badalne wali: mile-jule unit ko ek ginti me badlo, aur fark ghataana ban jaata hai.
- Kaam ko `dayNumber` aur `fineFor` me baantne se har hissa akele test ho saka. Functions chapter ki seekh, "ek function, ek kaam", aise problems me sabse zyada kaam aati hai.
- `L` late dinon ka fine `L = 16` tak har din 2 badhta hai aur uske baad har din 5. Graph par ye do seedhi lines hain jo 16 par mudti hain, isiliye mod ke dono taraf ek-ek value sahi test hai.
- Day number **hafte ka din** bhi muft deta hai: jin do dates ke day numbers 7 ke multiple se alag hain wo hafte ke ek hi din padti hain.

> **Note:** Mistake diary sabse achha tab kaam karti hai jab usme wahi input ho jisne code toda. "Leap years bhool gaya" achha hai; "`20-02-2024 05-04-2024` ne 102 diya, jawab 107 hai" behtar hai, kyunki sudhaar ke baad tum use phir chala sakte ho.

### Aam galtiyan

- Leap years ko nazarandaaz karna.
- Issue wala din ginna, `+ 1`.
- Din 15 se ₹5 lagaana.
- 16 ki jagah 15 saste din.
- Leap year ke January ya February ki dates ke liye leap din jod dena.
- Date ko galat positions par kaatna, jaise saal ko position 5 se padhna.

### Hum khud kaise test karein?

Din-dar-din walk chhote aur madhyam loans ke liye perfect checker hai. Zyaadatar languages me ek date library bhi hoti hai (jaise Python ka `datetime`) jo do dates ghata sakti hai; kai random dates par `dayNumber` jaanchne ke liye use use karo, par solution me apna function likho, kyunki maksad calendar samajhna hai. Theek 13, 14, 15, 16, 29, 30, 31 aur 32 din ke loans, 29 February ke paar loans, aur 31 December ke paar loans chuno.

### Hamare tests kin edge cases ko jaanchte hain

Issue wale din hi lauti kitaab, theek 14 din ke loans aur 30 ke aas-paas ke din, 2000 aur 2024 jaise leap years me 29 February ke paar loans, 31 December ke paar loans, 29 February ko shuru ya khatam hone wale loans, `01-01-2000` se `31-12-2099` tak ka sabse lamba loan, aur ek input me `2·10^4` loans.

### Interview follow-ups

- "Fine ki seema ₹500 hai." `min(fineFor(borrowed), 500)`: niyam me ek aur tukda.
- "Ravivaar nahi gine jaate." Day numbers ke saath kisi date ka hafte ka din uske number modulo 7 se pata chalta hai, isliye loan ke andar ke Ravivaar gino aur ghatao.
- "Saal 2400 tak ja sakte hain." Tab 2100, 2200 aur 2300 leap years **nahi** hain, aur hamara poora `isLeap` niyam ise pehle se sambhaalta hai. Har date par 400 saalon ka loop phir bhi tez hai; saalon ki shuruaat ki table ise aur tez banati hai.
- "Diye gaye issue date aur dinon ke liye return date print karo." Ulti disha me jao: day number se wapas `DD-MM-YYYY`, pehle poore saal aur phir poore mahine ghata kar.

**Reflection naye idea ko purane se jodta hai: date ko ek number me badalna wahi chaal hai jo `HH:MM` ko minutes me badalna, aur functions chapter ke do chhote functions, ek dinon ke liye aur ek fine ke liye, har niyam ko itna simple rakhte hain ki haath se jaancha ja sake.**
