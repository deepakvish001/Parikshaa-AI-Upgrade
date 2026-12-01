## Samasya

**Har tournament players ki ek list deta hai, "name runs wickets" ki tarah. Teen naam print karne hain: sabse zyada runs wala player, sabse zyada wickets wala player (ya `NONE` agar kisi ne wicket nahi li), aur sabse zyada `runs + 20 · wickets` wala player. Har tie par list me pehle aane wala player jeetta hai, aur har tournament zero se shuru hota hai.**

```text
Input          Output
2              Rohit Bumrah Jadeja
4              Pant NONE Pant
Rohit 45 0
Bumrah 5 3
Jadeja 38 2
Kohli 45 1
2
Gill 12 0
Pant 30 0
```

Tournament 1 me Rohit aur Kohli dono ke 45 runs hain, aur Rohit pehle aata hai. Bumrah ki wickets sabse zyada hain, 3. Jadeja ka score sabse achha hai, `38 + 20 · 2 = 78`. Tournament 2 me kisi ne wicket nahi li, to bowler `NONE` hai, aur baaki dono awards Pant jeetta hai.

Ye foundations revision ka aakhri problem hai, aur ise is tarah banaya gaya hai ki ye ek saath kai purani seekhon ko chhue: kai test cases padhna, har record ke liye ek struct, ek me teen "max with index" loops, tie ke liye strict tulna, ek "koi jawab nahi" wala case, aur hamari mistake diary ka reset niyam.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ke chaar kadam hain: samasya samjho, plan banao, plan ko chalao, aur peeche mud kar dekho. Is editorial me hum inhe isi kram me follow karenge, aur har kadam par pahunch kar uska naam lenge.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab data type aur edge cases tay karte hain, aur poochhna dikhata hai ki tum input ke baare me sochte ho, sirf seedhe raaste ke baare me nahi.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

**Polya ka kadam 1: samjho.** Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **tournaments** milte hain. Har ek **alag** hai: kuch bhi aage nahi jaata.
- Tournament `n` **players** ki list hai. Har player **teen values** hai: naam, runs aur wickets. Ye teeno saath ki cheezein hain, isliye hamare code me bhi saath chalni chahiye.
- **Teen awards** hain, aur har ek "kiske sabse zyada" wala sawaal hai, par har ek **alag value** dekhta hai:
  - batsman: `runs`;
  - bowler: `wickets`, aur sirf **kam se kam ek** wicket wale players jeet sakte hain;
  - all-rounder: `runs + 20 · wickets`.
- **Tie** par **list me pehla** player jeetta hai. Ye teeno awards ke liye sach hai.
- Agar **kisi ne bhi** wicket nahi li, to bowler `NONE` hai. Batsman aur all-rounder hamesha hote hain, kyunki har tournament me kam se kam ek player hai.
- Hum **naam** print karte hain, numbers nahi.

Kisi bhi logic se pehle, us code ki shakal likhte hain jise hum bharenge:

```cpp
struct Player {
    string name;
    int runs;
    int wickets;
    int score() const { return runs + 20 * wickets; }
};

string pickTeam(const vector<Player>& players) {
    // walk the players once
    // keep the best batsman, the best bowler and the best all-rounder so far
    // return "batsman bowler allrounder", with NONE when there is no bowler
}

int main() {
    // read t
    // for each tournament: read n and the n players, print pickTeam(players)
    return 0;
}
```

Hume abhi `pickTeam` ki body nahi pata. Par hum jaante hain ki andar kya jaata hai (players ki list), bahar kya aata hai (teen naamon ki ek line), aur ye ki har tournament ki apni call hoti hai. Yahi aakhri baat hume ek purani galti se pehle hi bacha leti hai: agar bests `pickTeam` ke andar rehte hain, to wo har tournament ke liye naye bante hain.

### Players ke baare me sawaal

- Kya player ke 0 runs ho sakte hain? **Haan**.
- Kya player ki 0 wickets ho sakti hain? **Haan**, aur bahut players ki hongi.
- Kya tournament ke har player ki 0 wickets ho sakti hain? **Haan**. Tab bowler `NONE` hai.
- Kya do players ka naam ek ho sakta hai? **Haan**, isse fark nahi padta: hum jeetne wale ka naam print karte hain, aur jeetne wala position se chunte hain, naam se nahi.
- Values kitni badi hain? Runs 0 se 2000 tak aur wickets 0 se 10 tak, to score zyada se zyada `2000 + 200 = 2200` hai. `int` kaafi se zyada hai.

### List ke baare me sawaal

- Kya tournament me ek player ho sakta hai? **Haan**. Wahi batsman aur all-rounder hai, aur agar usne wicket li to bowler bhi.
- Kul kitne players? Ek tournament me 10^4 tak, aur saare tournaments milakar zyada se zyada `3·10^4`.
- Kya list kisi tarah sorted hai? **Nahi**. "List me pehla" ka matlab input ke kram me pehla.

### Output ke baare me sawaal

- Har tournament ki ek line, teen shabd single spaces ke saath.
- Bowler `NONE` ho sakta hai; baaki do hamesha asli naam hain.
- Ek player ek hi line me do ya teen baar aa sakta hai.

> **Note:** Plan banane se pehle teeno award ke niyam apne shabdon me likh lo. Jab ek problem me teen milte-julte niyam hon, to bug aksar us ek niyam me hota hai jo thoda alag hai: yahan bowler ka "kam se kam ek wicket".

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

**Polya ka kadam 2: plan banao.** Pehle kuch examples dekhte hain.

```text
Rohit 45 0
Bumrah 5 3
Jadeja 38 2
Kohli 45 1      ->  Rohit Bumrah Jadeja
```

**Kyun ye example?** Isme batsman ke liye tie hai (45 aur 45), to ye "list me pehla" jaanchta hai. Aur teeno awards teen alag players ko jaate hain, to ye jaanchta hai ki hum teen alag bests rakhein.

```text
Gill 12 0
Pant 30 0       ->  Pant NONE Pant
```

**Kyun ye example?** Kisi ne wicket nahi li. Ye `NONE` wala case jaanchta hai, aur dikhata hai ki ek player do awards jeet sakta hai. Ye sample ka doosra tournament bhi hai, to ye jaanchta hai ki tournament 1 ke bests (45 runs, 78 ka score) tournament 2 me na risein.

```text
Asha 20 1
Mithali 40 0
Jhulan 0 2      ->  Mithali Jhulan Asha
```

**Kyun ye example?** Teeno players ka score ek hai: `20 + 20 = 40`, `40 + 0 = 40` aur `0 + 40 = 40`. All-rounder unme pehla hona chahiye, Asha. Teen-tarfa tie, tie ke niyam ki sabse kadi jaanch hai.

```text
Ravi 0 0        ->  Ravi NONE Ravi
```

**Kyun ye example?** Sabse chhota tournament: ek player jiske paas kuch nahi. 0 runs wala batsman phir bhi batsman hai, par 0 wickets wala bowler, bowler nahi hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, isme tie hai, aur har award kisi alag ko jaata hai, to code ki har tulna maayne rakhti hai.

Kuch observations:

- Har award arrays chapter ka **"max with index"** pattern hai: ab tak ka best rakho, aur use tabhi badlo jab koi **strictly** behtar aaye. Strict `>` hi tie par pehle player ko jitata hai.
- Teeno awards **ek hi list** dekhte hain. Teeno checks **ek loop** ke andar chala sakte hain, ek-ek player karke.
- Har player teen values ka ek **record** hai. `struct` (C++), ya ek chhoti `class` (Java, Python, JavaScript) unhe saath rakhti hai, taaki hum kabhi ek player ke runs ko doosre ke naam se na milayein.
- Best bowler par ek **filter** hai: 0 wickets wala player chhod diya jaata hai. Aur agar har player chhoot jaaye, to jawab `NONE` hai. Isliye bowler ka best "koi nahi" se shuru hona chahiye, pehle player se nahi.
- Batsman aur all-rounder bhi "koi nahi" se shuru ho sakte hain, aur pehla player "koi nahi" ko hamesha badal deta hai. Is tarah teeno bests ek hi niyam follow karte hain.
- Hume kam se kam `O(n)` chahiye: jeetne wala kahin bhi ho sakta hai, isliye har player dekhna padega.

### Brute force

Sabse seedha plan hai har award ko alag se hal karna. Ek award ke liye: pehle list par chal kar sabse achhi value dhoondho, phir shuru se dobara chalo aur us value wala pehla player lo.

```python
def first_with_best(value):
    best = max(value(r) for r in rows)
    for r in rows:
        if value(r) == best:
            return r[0]

bat = first_with_best(lambda r: r[1])
if max(r[2] for r in rows) == 0:
    bowl = "NONE"
else:
    bowl = first_with_best(lambda r: r[2])
allr = first_with_best(lambda r: r[1] + 20 * r[2])
```

Ye sahi hai. Tie ka niyam saaf hai, kyunki doosri walk aage se shuru hoti hai, aur `NONE` wale case ka apna check hai. Ye phir bhi `O(n)` hai, par ye list par lagbhag chhah baar chalta hai. Isse poori list memory me chahiye, aur bowler ka special case normal flow ke bahar baitha hai, jahan use bhoolna aasan hai.

### Optimal

Chalo list par ek baar chalte hain aur teen "ab tak ke best" players rakhte hain: `bat`, `bowl` aur `allr`. Teeno **koi nahi** se shuru hote hain (Python me `None`, C++ me index `-1`, Java me `null`).

Har player `p` ke liye:

1. Agar `bat` koi nahi hai, ya `p.runs > bat.runs`, to `bat = p`.
2. Agar `p.wickets > 0`, aur `bowl` koi nahi hai ya `p.wickets > bowl.wickets`, to `bowl = p`.
3. Agar `allr` koi nahi hai, ya `p.score() > allr.score()`, to `allr = p`.

Loop ke baad bowler ka naam `bowl.name` hai, ya `NONE` agar `bowl` abhi bhi koi nahi hai.

Chalo pehle example par haath se chalate hain, index 0 se shuru karke:

- Index 0, Rohit, 45 runs, 0 wickets, score 45.
  - `bat` koi nahi hai, to `bat = Rohit`.
  - 0 wickets: bowler wala check chhoot jaata hai.
  - `allr` koi nahi hai, to `allr = Rohit`.
- Index 1, Bumrah, 5 runs, 3 wickets, score `5 + 60 = 65`.
  - `5 > 45`? Nahi.
  - 3 wickets, aur `bowl` koi nahi hai, to `bowl = Bumrah`.
  - `65 > 45`? Haan, `allr = Bumrah`.
- Index 2, Jadeja, 38 runs, 2 wickets, score `38 + 40 = 78`.
  - `38 > 45`? Nahi.
  - `2 > 3`? Nahi.
  - `78 > 65`? Haan, `allr = Jadeja`.
- Index 3, Kohli, 45 runs, 1 wicket, score `45 + 20 = 65`.
  - `45 > 45`? **Nahi**. Barabar behtar nahi hai, to Rohit hi rehta hai. Yahi tie ka niyam kaam kar raha hai.
  - `1 > 3`? Nahi.
  - `65 > 78`? Nahi.
- Line `Rohit Bumrah Jadeja` hai.

Phir tournament 2 dobara `pickTeam` bulata hai, aur teeno bests phir se koi nahi se shuru hote hain. Gill `bat` aur `allr` banta hai, phir Pant 30 runs aur 30 ke score ke saath dono ko badal deta hai. Kisi ne wicket nahi li, to `bowl` koi nahi hi rehta hai aur hum `Pant NONE Pant` print karte hain.

**Insights ka recap:**

1. Teen awards **ek** loop me teen "max with index" checks hain.
2. Strict `>` tie par **pehla** player muft me deta hai.
3. Har best ko **koi nahi** se shuru karna pehle player aur `NONE` wale case ko ek hi code se sambhal leta hai.
4. Bests us function ke **andar** rehte hain jo ek tournament sambhalta hai, isliye wo khud reset ho jaate hain.

Ab galat modon ko dekhte hain. Har ek mistake diary ki asli entry hai, to chalo har ek ko uski seekh ke saath likhte hain.

**Galat mod 1: `>` ki jagah `>=`.** Ye bekhatra lagta hai, kyunki "bada ya barabar" sunne me "kam se kam utna achha" jaisa lagta hai. Par `>=` ke saath har barabar player pehle wale ko **badal deta** hai. Pehle example par Kohli Rohit se batsman award le leta hai, aur line `Kohli Bumrah Jadeja` ban jaati hai. **Seekh: jab barabar cheezon me pehli ko jeetna ho, to best ko sirf strictly behtar par badlo.**

**Galat mod 2: bowler pehle player se shuru hota hai.** Max shuru karne ka aam tareeka `best = players[0]` hai. Runs aur score ke liye ye theek hai. Wickets ke liye ye filter tod deta hai: tournament 2 me Gill 0 wickets ke saath bowler ban jaata hai, aur line `Pant Gill Pant` hoti hai. **Seekh: jab value ko ginti me aane ke liye koi test paas karna ho, to shuru ka best "koi nahi" hona chahiye, aur jawab ko uske liye jaanchna chahiye.**

**Galat mod 3: bests tournament loop ke bahar rehte hain.** Agar `bestRuns`, `batName` aur baaki global hain, to tournament 2 board par pehle se 45 runs ke saath shuru hota hai. Gill ke 12 aur Pant ke 30 kabhi behtar nahi hote, aur line `Rohit Bumrah Jadeja` dohra deti hai. **Seekh: test case jo kuch bhi badalta hai, wo us test case ke liye naya banna chahiye. Sabse safe tareeka hai use us function ke andar rakhna jo ek test case sambhalta hai.**

> **Note:** In teeno galat modon me se koi bhi har test par fail nahi hota. Har ek tab paas ho jaata hai jab tie na ho, jab koi wicket le, ya jab baad ke tournaments zyada mazboot hon. Isiliye sample me ek tie hai, bina wickets ka ek tournament hai, aur ek kamzor doosra tournament hai: har example ek galti pakadne ke liye chuna gaya.

## Code likho

**Polya ka kadam 3: plan ko chalao.** Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har player **teen values ek record me** padha gaya, naam, runs, wickets ke kram me? Haan.
- Kya teeno bests **koi nahi** se, ek tournament wale function ke andar, shuru hote hain? Haan.
- Kya teeno tulna **strict** `>` hain? Haan.
- Kya bowler wala check **0 wickets** wale players ko chhodta hai? Haan: `p.wickets > 0` pehle aata hai.
- Kya `bowl` abhi bhi koi nahi ho to `NONE` print hota hai? Haan.
- Kya score `runs + 20 * wickets` hai, 20 wickets par? Haan.
- Kya output ek buffer me banta hai, taaki `3·10^4` players aur `1000` lines tez print hon? Haan.

C++ me bests vector ke **indices** hain (`-1` matlab koi nahi). Java aur Python me wo player objects ke references hain (`null` / `None` matlab koi nahi). Dono ek hi tarah kaam karte hain; debugging ke waqt index print karna aksar aasan hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

**Polya ka kadam 4: peeche mud kar dekho.** Chalo pehle sample par code ko kadam-kadam dekhte hain: har baar jab teeno me se koi best badalta hai, aur har print hui line.

[[visual:cricket-team-pick-dry-run]]

### Time complexity kya hai?

Har player ek baar padha jaata hai aur teen baar milaya jaata hai, isliye Time complexity har tournament ki `O(n)` hai aur poore input ki `O(3·10^4)`. Brute force bhi `O(n)` hai, par ek ki jagah lagbhag chhah walks ke saath.

### Space complexity kya hai?

Ek tournament ke players ke liye `O(n)`. Logic khud sirf teen references ya indices rakhta hai. Chahein to list hata kar har player ko padhte hi milaa sakte hain, `O(1)` extra space ke liye.

### Dilchasp observations

- Ek hi list ke baare me teen sawaalon ko teen loops nahi chahiye. Ek loop kai "ab tak ke best" values saath-saath le ja sakta hai, jab tak har ek ka apna niyam ho.
- "Koi nahi" ek asli value hai. Best ko koi nahi se shuru karna use pehle element se shuru karne se saaf hai, aur jab kuch elements ko jeetne ki ijaazat na ho tab yahi ek sahi shuruaat hai.
- Struct "player `i` ke runs" aur "player `i` ka naam" ko ek cheez bana deta hai, `players[i]`. Aise bugs jahan naam aur number alag players se aayein, namumkin ho jaate hain.
- Tie ka niyam aur loop ki disha saath kaam karte hain: kyunki hum aage se chalte hain aur sirf strictly behtar par badalte hain, sabse pehla best hamesha bachta hai.

### Aam galtiyan

- `>` ki jagah `>=`, jisse barabar players me aakhri jeet jaata hai.
- Bowler ko pehle player se shuru karna, jisse 0-wicket wala player jeet jaata hai ya `NONE` kabhi print nahi hota.
- Bests ko tournament loop ke bahar declare karna aur kabhi reset na karna.
- Score ko `20 * runs + wickets` likhna.
- Naam ki jagah best value print karna.
- Teeno values ko teen alag arrays me padhna aur phir indices mila dena.

### Hamare tests kin edge cases ko jaanchte hain

0 runs aur 0 wickets wala ek-player tournament, aise tournaments jahan koi wicket nahi leta, har award ke liye teen-tarfa tie, pehle aur aakhri player ke beech tie, ek player jo teeno awards jeete, har award alag player ko jaata hua, kai tournaments jo ek ke baad ek kamzor hote jaate hain (taaki bache hue bests jeet jaayein), sabse badi values, aur kul `3·10^4` players.

### Tumhari mistake diary ke liye entries

Ye teen lines apne shabdon me, aaj ki tareekh ke saath, likho:

1. "Tie par pehla" ka matlab strict `>`.
2. Jis best ko koi test paas karna ho, wo koi nahi se shuru hota hai, aur output koi nahi ke liye jaanchta hai.
3. Har test ki state har test wale function ke andar rehti hai.

Agli baar jab problem "pehla", "agar koi na ho" ya "t test cases" kahe, to code karne se pehle apni diary padho.

### Interview follow-ups

- "Har jeetne wale ke runs, wickets aur score bhi print karo." Bests poore records hain, to values pehle se wahan hain: `bat.runs`, `bowl.wickets`, `allr.score()` print karo.
- "Batsman award runs se do, aur tie par kam wickets se." Ek tulna ko do me badlo: `runs` bade, ya `runs` barabar aur `wickets` kam. Ise ek chhote function `betterBatsman(a, b)` ki tarah likhne se loop padhne layak rehta hai.
- "Top 3 batsmen print karo." Ab ek best kaafi nahi; ab tak ke teen best rakho, ya players ko sort karo, jo S3 me aata hai.
- "List itni badi hai ki rakhi nahi ja sakti." Har player ko padhte hi milao; player dekhne ke baad plan me list ki zaroorat kahin nahi.

**Reflection naye idea ko purane se jodta hai: poora problem arrays chapter ka max-with-index loop hai, structs par ek saath teen baar chalta hua, is chapter ki mistake diary ke tie niyam, "koi nahi" wali shuruaat aur har test ke reset ke saath.**
