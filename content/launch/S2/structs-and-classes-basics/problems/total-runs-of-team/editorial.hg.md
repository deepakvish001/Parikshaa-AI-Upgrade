## Samasya

**Ek scorer cricket players ko records ki tarah likhta hai: naam, team letter (`A` ya `B`) aur runs. Har team ke kul runs print karo, phir jeetne wali team ke top scorer ka naam, ya `TIE` agar totals barabar hon. `teamTotal` aur `winnerLine` likho.**

```text
Input          Output
5              110 72
Kabir A 45     Kabir
Rohit B 60
Dev A 45
Sameer B 12
Arnav A 20
```

Team `A` ke `45 + 45 + 20 = 110` hain aur team `B` ke `60 + 12 = 72`, isliye `A` jeetti hai. Team `A` ka top score Kabir aur Dev dono ka hai, aur Kabir pehle aata hai.

## Samasya samjho

Turant code par mat koodo. Pehle problem ko ek system se samjho, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. Yahan ek sawaal (total kitna bada ho sakta hai?) data type tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **players** milte hain, har line par ek. Har player **ek record** hai jisme teen fields hain: `name`, `team` aur `runs`.
- Line 1 me **do totals** hain: team `A` ke saare runs, phir team `B` ke saare runs.
- Line 2 me **sirf jeetne wali team ka naam** aata hai. Poore match ka best player haarne wali team me bhi ho sakta hai. Ye zaroori hai.
- Totals barabar hon to line 2 par shabd `TIE` aata hai.
- Jeetne wali team ke andar sabse zyada runs par tie ho, to input me **pehla** player jeetta hai.

Koi logic likhne se pehle, code ka dhaancha likh lete hain:

```cpp
struct Player {
    string name;
    char team;
    int runs;
};

long long teamTotal(const vector<Player>& players, char t);
string winnerLine(const vector<Player>& players, long long totalA, long long totalB);
```

Body abhi nahi pata. Par ye pata hai ki kya andar jaata hai aur kya bahar aata hai. Ek hi function **dono** teams ke liye kaam karta hai, kyunki team letter ek parameter hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam `1` player hota hai.
- Kitni lambi ho sakti hai? **2·10^4 players tak.**
- Kya players team ke hisaab se group me hain? **Nahi**. `A` aur `B` mile-jule aate hain.
- Kya kisi team me koi player na ho, ye ho sakta hai? **Haan**. Tab uska total `0` hai.

### Fields ke baare me sawaal

- Kya runs `0` ho sakte hain? **Haan**. Runs `0` se `10^9` tak hain.
- Kya ek total `2^31 - 1` ke paar ja sakta hai? **Haan**. `10^9` runs wale teen players hi `3·10^9` bana dete hain, aur sabse bada total `2·10^13` hai. Isliye total C++ me `long long` aur Java me `long` hona chahiye. Ek player ke runs phir bhi `int` me samaate hain.
- Kya team letter lowercase ho sakta hai? **Nahi**. Wo hamesha `A` ya `B` hai.

> **Note:** `int` chunne se pehle sabse badi ginti ko sabse bade value se guna karo. Yahan `2·10^4 × 10^9 = 2·10^13`, jo `2^31 - 1` (lagbhag `2.1·10^9`) se bahut upar hai.

### Output ke baare me sawaal

- Hamesha do lines.
- Jab totals alag hon, kya top scorer hamesha milta hai? **Haan**. Jeetne wali team ke `0` se zyada runs hain, isliye usme kam se kam ek player hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Amit A 50, Babu B 90, Chintu A 45, Dinu B 4   ->  95 94, Amit
```

**Kyun ye example?** Team `A` sirf `1` run se jeetti hai, par match me sabse zyada runs team `B` ke Babu ke hain. Jawab jeetne wali team se aana chahiye, isliye Amit.

```text
Jeet A 7, Karan B 7   ->  7 7, TIE
```

**Kyun ye example?** Totals barabar hain, isliye hume `TIE` print karna hai, koi naam nahi.

```text
Kabir A 45, Rohit B 60, Dev A 45, Sameer B 12, Arnav A 20   ->  110 72, Kabir
```

**Kyun ye example?** Isme dono teams mili-juli hain, jeetne wali team ke andar top par tie hai, aur poore match ka best player haarne wali team me hai. Haath se chalane ke liye hum isi ko lenge.

Kuch observations:

- Total ek **filtered sum** hai: saare players par chalo, sirf sahi team walon ko jodo.
- Wahi walk, pehle `t = 'A'` aur phir `t = 'B'` ke saath, dono totals de deta hai.
- Top scorer ek **running best** hai, par sirf un players par jinka `team == win` hai.

### Brute force

Sabse seedha idea har team ko apni list me copy karta hai, har list jodta hai, aur jeetne walon ko runs ke hisaab se sort karta hai.

```python
team_a = [p for p in players if p.team == "A"]
team_b = [p for p in players if p.team == "B"]
sa = sum(p.runs for p in team_a)
sb = sum(p.runs for p in team_b)
winners = team_a if sa > sb else team_b
top = sorted(winners, key=lambda p: -p.runs)[0]
```

Jab totals alag hon to ye sahi hai, kyunki stable sort tie par pehle player ko rakhta hai. Par ye har record copy karta hai, sirf ek player chahiye tab bhi sort karta hai, aur `TIE` ke liye phir bhi alag check chahiye.

### Optimal

Chalo do chhote functions se karte hain. `teamTotal` ek 64-bit total `0` se shuru karta hai aur `p.runs` tabhi jodta hai jab `p.team == t` ho.

```python
def team_total(players, t):
    total = 0
    for p in players:
        if p.team == t:
            total += p.runs
    return total
```

`winnerLine` pehle tie sambhalta hai. Phir wo `best` rakhta hai: jeetne wali team ke ab tak ke best player ka **index**. Hum ise `-1` se shuru karte hain, jiska matlab hai "is team ka koi player abhi nahi dikha", kyunki index `0` doosri team ka player bhi ho sakta hai.

```python
def winner_line(players, total_a, total_b):
    if total_a == total_b:
        return "TIE"
    win = "A" if total_a > total_b else "B"
    best = -1
    for i in range(len(players)):
        if players[i].team == win:
            if best == -1 or players[i].runs > players[best].runs:
                best = i
    return players[best].name
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- `teamTotal(players, 'A')`: Kabir `45`, total `45`; Dev `45`, total `90`; Arnav `20`, total `110`. Rohit aur Sameer chhoot jaate hain.
- `teamTotal(players, 'B')`: Rohit `60`, total `60`; Sameer `12`, total `72`.
- `110 == 72`? Nahi. `110 > 72`, isliye `win = 'A'`.
- `i = 0`: Kabir `A` me hai aur `best == -1`, isliye `best = 0`.
- `i = 1`: Rohit `B` me hai. Chhod do, bhale hi `60` match me sabse zyada hai.
- `i = 2`: Dev `A` me hai. Kya `45 > 45`? Nahi. `best` `0` hi rehta hai.
- `i = 3`: Sameer `B` me hai. Chhod do.
- `i = 4`: Arnav `A` me hai. Kya `20 > 45`? Nahi.
- Jawab `players[0].name` hai: `Kabir`. Hum `110 72` print karte hain, phir `Kabir`.

Ek galat raasta dekhne laayak hai: pehli koshish aksar jeetne wali team dhoondh leti hai aur phir purane topper loop se best player chun leti hai, `players[i].team == win` check kiye bina. Hamare example par wo Rohit print karta hai, jo haar gaya. **Seekh: jab sawaal ek group ke baare me ho, to use jawab dene wala har loop us group se filter kare.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya total `long long` / `long` hai, `int` nahi? Haan, isliye `3000000000` sahi rehta hai.
- Kya naam dhoondhne se pehle `TIE` check hota hai? Haan.
- Kya `best` `-1` se shuru hota hai, aur har tulna team bhi check karti hai? Haan.
- Kya tulna strict `>` hai? Haan, isliye tie par pehla player rehta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har juda run, `best` ka har badlav, aur print hui do lines.

[[visual:team-runs-dry-run]]

### Time complexity kya hai?

`teamTotal` har player ko ek baar dekhta hai, aur hum use do baar bulate hain. `winnerLine` ek aur pass karta hai. Har kadam `O(1)` hai, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Records ki list `O(n)` leti hai. Functions ko sirf `O(1)` extra chahiye: ek total, ek letter aur ek index.

### Dilchasp observations

- Team letter ko parameter banane se ek function do jawab de deta hai.
- Jab pehla record shayad us group ka na ho jise hum dhoondh rahe hain, tab `best = -1` imaandaar shuruaat hai.
- Sum ka type is par nirbhar hai ki kitne values jod rahe ho, sirf ek value ke size par nahi.

### Aam galtiyan

- `int` total, jo `2^31 - 1` ke paar ulat jaata hai aur haarne wali team ko jeetne wali bhi dikha sakta hai.
- `TIE` case bhool kar koi naam print kar dena.
- Top scorer ko jeetne wali team ki jagah saare players me dhoondhna.

### Edge cases jo hamare tests check karte hain

Ek player, bina players wali team, har run `0`, `1` run se jeet, jeetne wali team me top par tie, `3·10^9` aur `10^13` ke totals, aur `2·10^4` players.

### Interview follow-ups

- "Har team ka top scorer print karo." Wahi search do baar bulao, har letter ke saath ek baar.
- "`26` teams hain, `A` se `Z`." `26` totals ka ek array rakho aur `runs` ko index `team - 'A'` par jodo.

**Reflection naye idea ko purane se jodta hai: team total wahi seedha running sum hai jiske aage ek `if` laga hai, aur top scorer wahi topper loop hai usi `if` ke saath.**
