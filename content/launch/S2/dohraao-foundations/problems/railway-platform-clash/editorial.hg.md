## Samasya

**Hume `n` trains milti hain, har ek ka ek din ka aane aur jaane ka time `HH:MM`. Train apne aane ke minute se lekar jaane ke minute tak station par hai, jaane wala minute shaamil nahi. Ek hi minute par station par khadi trains ki sabse badi ginti print karo.**

```text
Input          Output
3              2
10:00 10:30
10:15 11:00
10:30 10:45
```

`10:15` se `10:29` tak pehli do trains dono station par hain. `10:30` par pehli train ja chuki hai aur teesri aa gayi hai, isliye phir se do hain, teen kabhi nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Isme do ishaare chhupe hain: "usi din" aur "minute". Ek din me sirf `24 · 60 = 1440` minutes hote hain. Jab jin values ki hume parwaah hai wo itni kam hon, to har value ka ek box aazmaane laayak plan hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` **trains** hain. Har ek ka ek **aana** aur ek **jaana** hai.
- Time 24 ghante ki ghadi par `HH:MM` hain, sab **ek hi din** ke.
- Train minute `x` par station par hai jab **aana ≤ x < jaana**. Aane ka minute ginta hai; jaane ka minute **nahi**. Ye zaroori hai.
- Hume ek minute par trains ki **sabse badi ginti** chahiye, minute khud nahi.
- Jawab kam se kam 1 hai, kyunki har train kam se kam ek minute station par hoti hai.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read n
    // for each train: read "HH:MM HH:MM", turn both into minutes of the day
    // find the minute with the most trains at the station
    // print that number
    return 0;
}
```

Abhi hume nahi pata ki wo minute tezi se kaise milega. Chalo pehle input ke baare me sawaal poochhte hain.

### Trains ke baare me sawaal

- Kitni? **`10^5` tak.**
- Kya do trains ke time bilkul same ho sakte hain? **Haan**. Tab unhe do platforms chahiye.
- Kya ek train poora din ruk sakti hai? **Haan**: `00:00 23:59` allowed hai.
- Kya ek train sirf ek minute ruk sakti hai? **Haan**: `09:05 09:06` sirf `09:05` par wahan hai.

### Times ke baare me sawaal

- Kya format hamesha do-do digits wala `HH:MM` hai? **Haan**: `09:05`, kabhi `9:5` nahi.
- Range kya hai? **`00:00` se `23:59`.** Aadhi raat ke baad ke minutes me ye `0` se `1439` hai.
- Kya jaana hamesha aane ke baad hai? **Haan**, usi din. Koi train aadhi raat paar nahi karti.

> **Note:** "Kya aakhri minute ginta hai?" wahi sawaal hai jo is problem ko tay karta hai. Jab bhi statement koi range de, dono sire jaancho: yahan shuruaat andar hai aur aakhir bahar. Koi code likhne se pehle ise `a ≤ x < d` ki tarah likh lo.

### Output ke baare me sawaal

- Ek number. Ye 1 aur `n` ke beech hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
10:00 10:30, 10:15 11:00, 10:30 10:45   ->  2
```

**Kyun ye example?** Train 1 theek `10:30` par jaati hai jab train 3 aati hai. Jo hal jaane ka minute bhi ginta hai wo yahan 3 bolega. Ye us ek niyam ko jaanchta hai jo sabse zaroori hai.

```text
23:00 23:59, 00:00 23:59, 09:05 09:06, 14:40 18:00   ->  2
```

**Kyun ye example?** Isme din ke pehle aur aakhri minutes hain, ek minute ka rukna hai, aur `14:40` ke baad ke time hain. `23:59` jaise time wahi jagah hain jahan galat conversion range ke bahar chala jaata hai.

```text
08:10 08:20, 08:10 08:20, 08:10 08:20   ->  3
```

**Kyun ye example?** Same time wali teen trains. Jawab `n` hai, jo sabse bada ho sakta hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, aur isme "ek jaati hai jab doosri aati hai" wala case hai.

Kuch observations:

- Time `HH:MM` din ka minute `HH · 60 + MM` hai. `10:30` hai `630`, `1030` nahi.
- Sirf **1440** minutes hain. Har ek ke liye hum maujood trains gin sakte hain.
- Trains ki ginti **sirf** aane par (1 badhti hai) ya jaane par (1 ghatti hai) badalti hai. Un minutes ke beech wo same rehti hai.
- Sabse vyast minute hamesha kisi train ke **aane** ka minute hota hai: ginti sirf aane par badhti hai.

### Brute force

Pehla idea jo dimaag me baithta hai: din ke har minute ke liye har train ko dekho aur maujood trains gino.

```python
best = 0
for m in range(1440):
    here = 0
    for a, d in trains:
        if a <= m < d:
            here += 1
    best = max(best, here)
```

Ye sahi hai aur jaanchne me bahut aasan. Par iski keemat `1440 · n` checks hai, jo `n = 10^5` ke liye `1.44·10^8` hai. C++ me shaayad paas ho jaaye, par Java me dheema hai aur Python me bahut zyada dheema.

Aakhri observation ek aur brute force deta hai: sirf aane ke minutes jaancho. Har train ke liye uske aane par maujood trains gino. Ye `n · n` checks hain, `n = 10^5` ke liye `10^10`, jo aur bhi bura hai.

Dono idea kaam dohraate hain. Jab train 2 `10:15` par aati hai, trains 1 aur 3 ke liye kuch nahi badla, phir bhi brute force unhe dobara dekhta hai.

### Optimal

Chalo teesra observation use karte hain. Har minute par trains dobara ginne ki jagah, hum sirf ye likhte hain ki **ginti kaise badalti hai**:

- aane ke minute `a` par ginti **1 badhti** hai;
- jaane ke minute `d` par ginti **1 ghatti** hai.

Ek array `diff` rakho jisme har minute ka ek box ho, aur ek extra box. Har train ke liye `diff[a] += 1` aur `diff[d] -= 1`. Phir `0` se `1439` tak minutes par ek chalte total `cur` ke saath chalo: minute `m` par `diff[m]` ko `cur` me jodo. Ab `cur` theek minute `m` par station par trains ki ginti hai, aur sabse bada `cur` jawab hai.

```python
diff = [0] * 1441
for a, d in trains:
    diff[a] += 1
    diff[d] -= 1
cur = 0
best = 0
for m in range(1440):
    cur += diff[m]
    best = max(best, cur)
```

`cur` sahi kyun hai? Times `a` aur `d` wali train walk ke `a` tak pahunchne par `cur` me 1 jodti hai, aur walk ke `d` tak pahunchne par use wapas le leti hai. To wo minutes `a, a + 1, ..., d - 1` par gini jaati hai aur kisi aur minute par nahi. Yahi niyam `a ≤ x < d` hai. `d` par wala `-1` hi jaane ke minute ko bahar rakhta hai.

Ye frequency chapter ka **count array** hai, minute se indexed, aur saath me ek **chalta total**, sabse simple traversal pattern. Aise array ko hum **difference array** kehte hain: ye badlaav rakhta hai, aur chalta total badlaavon ko wapas ginti me badal deta hai.

Yahan koi sorting nahi hai. Array ka index **hi** time hai, isliye baayen se daayen boxes par chalna minutes ko pehle se kram me dekhta hai.

Chalo pehle example par ise haath se chalate hain, pehli train se. Minutes hain `10:00 = 600`, `10:30 = 630`, `10:15 = 615`, `11:00 = 660` aur `10:45 = 645`.

- Train 1, `600` se `630`: `diff[600] = 1`, `diff[630] = -1`.
- Train 2, `615` se `660`: `diff[615] = 1`, `diff[660] = -1`.
- Train 3, `630` se `645`: `diff[630] = -1 + 1 = 0`, `diff[645] = -1`.

Ab walk. `600` se pehle har box 0 hai, isliye `cur` 0 rehta hai.

- Minute `600`: `cur = 0 + 1 = 1`. `best = 1`.
- Minute `615`: `cur = 1 + 1 = 2`. `best = 2`.
- Minute `630`: `diff[630] = 0`, isliye `cur` 2 hi rehta hai. Ek hi minute par ek train gayi aur ek aayi.
- Minute `645`: `cur = 2 - 1 = 1`.
- Minute `660`: `cur = 1 - 1 = 0`.

Jawab `best = 2` hai, expected output. Minute `630` ko phir dekho: `+1` aur `-1` ek box me mile aur kat gaye. Yahi statement ka niyam kaam karte hue hai.

> **Note:** Jab tumhare paas tez idea ho, to use us ek example par jaancho jo seedhe galat version ko todta hai. Yahan wo hai "ek jaati hai jab doosri aati hai". Agar haath se chalane par 2 aaye, to seema ka niyam sahi hai; agar 3 aaye, to `-1` galat box me hai.

Chalo jo mila uska recap karte hain:

1. Ek din me sirf 1440 minutes hain, isliye har minute ka ek box sasta hai.
2. Ginti sirf aane aur jaane par badalti hai.
3. Aane par `+1`, jaane par `-1`, aur chalta total har minute ki ginti deta hai.
4. Jaane ke minute par hi `-1` us minute ko bahar rakhta hai.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: jaane ka minute vyast gina gaya.** Agar hum `-1` ko `d + 1` par rakhein, to train `d` par bhi gini jaati hai. Pehle example me tab minute `630` par trains 1, 2 aur 3 hain, aur jawab 3 ban jaata hai. **Seekh: statement se `<` ya `≤` padho, aur seema ko usi ke hisaab se sahi box me rakho.**

**Galat raasta 2: `HH:MM` ko number `HHMM` padhna.** `10:30` ko colon hata kar `1030` bana dena lalchata hai. Isse times ka kram bana rehta hai, isliye shuruaati times par jawab sahi bhi aa sakta hai. Par `23:59` ban jaata hai `2359`, jabki hamare array me sirf 1440 minutes hain, to index aakhir ke paar chala jaata hai: Java `ArrayIndexOutOfBoundsException` phenkta hai, aur C++ me ye undefined behaviour hai. **Seekh: ghadi ka time ghante guna 60 plus minute hai. Conversion ko sabse badi value par jaancho, `23:59 → 1439`.**

**Galat raasta 3: theek 1440 boxes ka array.** Walk sirf boxes `0..1439` padhta hai, par `23:59` par jaane wali train `diff[1439]` likhti hai, jo theek hai. To yahan 1440 boxes kaafi hote. Phir bhi hum ek extra box rakhte hain: agar kabhi niyam badle, maan lo "jaane ke minute tak vyast", to `-1` `d + 1 = 1440` par chala jaata hai aur code surakshit rehta hai.

**Galat raasta 4: Python me brute force.** `1440 · n` checks chhote lagte hain, par `n = 10^5` ke liye Python ko time limit se kahin zyada chahiye. Aur "sirf aane ke minutes jaancho" wala version, `n · n`, aur bhi bura hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya time `HH · 60 + MM` me badalta hai? Haan, ek chhote function `toMinutes` me, dono times ke liye use hua.
- Kya `-1` `diff[d]` me jaata hai, `diff[d + 1]` me nahi? Haan.
- Kya walk minutes `0..1439` par chalta hai? Haan.
- Kya `cur` aur `best` 0 se shuru hote hain? Haan, aur jawab waise bhi kam se kam 1 hai.
- Kya time ek shabd ki tarah padha jaata hai aur phir uske hisse kaate jaate hain? Haan: C++ me `substr(0, 2)` aur `substr(3, 2)`, Java me `substring(0, 2)` aur `substring(3, 5)`, Python me slices. C me `scanf("%d:%d", ...)` colon ke dono taraf ke numbers seedhe padhta hai.

Time ke dono hisson me do-do digits hain, jaise `09`. `"09"` ko `stoi`, `Integer.parseInt` ya `int()` se padhne par 9 milta hai, isliye shuru ka zero koi problem nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: pehle teeno trains apne badlaav likhti hain, phir walk badlaavon ko ginti me badalta hai.

[[visual:railway-platform-clash-dry-run]]

### Time complexity kya hai?

Har train do writes karti hai, `O(n)`. Walk 1440 minutes dekhta hai, `O(1440)`. To Time complexity `O(n + 1440)` hai, lagbhag `10^5` kadam, jabki minute-dar-minute brute force ke `1.44·10^8`.

### Space complexity kya hai?

`diff` array ke liye `O(1440)`. Hume trains store karne ki bhi zaroorat nahi: har ek padhte waqt ek baar use hoti hai.

### Dilchasp observations

- **Values ki range** ne tareeka chuna. Kyunki sirf 1440 sambhav times hain, time se indexed array chhota hai aur pehle se time ke kram me hai. Agar times `10^9` tak hote, to har time ka box nahi bana sakte, aur sorting chahiye hoti, jo agle stage me aati hai.
- Difference array **badlaavon ka log** hai, aur chalta total har pal ki **haalat** hai. Yahi jodi tab dikhti hai jab bahut saari ranges bahut saari positions me jodti hain.
- Agar hum sirf un minutes par chalein jahan `diff[m] != 0`, to bhi jawab same hai, kyunki `cur` aur kahin nahi badalta. Hamare references theek yahi karte hain, isiliye dry run me itne kam kadam hain.
- Sabse vyast minute hamesha aane ka minute hota hai. Ye sach hai aur proof me kaam ka hai, par ise seedhe use karne se dheema `n · n` tareeka milta hai. Sach observation hamesha tez plan nahi hota.

> **Note:** Mistake diary ki achhi entry bug nahi, niyam ka naam leti hai. "Maine `-1` `d + 1` par rakha" ek bug hai; "`a ≤ x < d` ke liye badlaav `d` par, `a ≤ x ≤ d` ke liye `d + 1` par" ek niyam hai jo tum aage ke har range problem me use kar sakte ho.

### Aam galtiyan

- Jaane ka minute ginna, `-1` ko `d + 1` par rakh kar.
- `HH:MM` ko `HH · 100 + MM` banana, jo beech me khaali jagah chhodta hai aur 1439 ke paar jaata hai.
- Padhte waqt aana aur jaana adla-badli karna, jisse har ginti negative ho jaati hai.
- Sirf minute `1438` tak chalna aur `1439` par badlaav chhod dena. Hamare tests me `23:58` par aane wali trains hain.
- Trains ki ginti ki jagah minute print karna.

### Hum khud kaise test karein?

Wo brute force likho jo har minute seedhe ginta hai, aur 1 se 8 trains ke kai chhote random timetables par use tez version se milao. Kuch trains ko chhoone do, jahan ek theek tab aaye jab doosri jaaye, kyunki seema ke bugs wahin rehte hain. Kuch time `14:40` ke baad aur kuch `00:00` aur `23:59` par daalo. Agar dono programs kabhi alag hon, to timetable print karo: wo aksar itna chhota hota hai ki haath se jaancha ja sake.

### Hamare tests kin edge cases ko jaanchte hain

Ek akeli train, ek minute ka rukna, ek minute par chhoone wali trains, kai same trains, poore din `00:00–23:59` rukne wali trains, `14:40` ke baad ka har time, ek rush hour jahan sab overlap karte hain, aise timetables jahan kuch overlap nahi karta, aur hamare input size ki ijaazat wale sabse bade timetables.

### Interview follow-ups

- "Sabse vyast minute kaunsa hai?" Pehla `m` yaad rakho jahan `cur` apne best par pahunchta hai; use `m / 60` aur `m % 60` se wapas `HH:MM` me print karo.
- "Train jaane ke baad har platform ko 5 minute safaai chahiye." Train apna platform `d + 5` tak rokti hai, isliye `-1` `d + 5` par jaata hai; array thoda bada karo.
- "Times seconds me diye gaye hain." Din me 86400 seconds hain, phir bhi chhota array.
- "Timetable poore saal ka hai, times `10^9` tak." Bahut zyada boxes. Aane aur jaane ke events sort karo aur kram se sweep karo, ye agle stage ka tareeka hai.

**Reflection naye idea ko purane se jodta hai: frequency chapter ka count array, minute se indexed, plus array traversal ka chalta total, ek walk me poora timetable hal kar deta hai, bas `-1` theek wahan rakho jahan statement ki range khatam hoti hai.**
