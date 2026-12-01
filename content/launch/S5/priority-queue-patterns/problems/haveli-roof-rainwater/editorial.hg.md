## Samasya

**Chhat tiles ka grid hai jinki oonchai `h[i][j]` hai. Baarish ka paani un tiles ke beech behta hai jo ek side share karte hain aur chhat se sirf bahari kinare se nikalta hai. Lambi baarish ke baad print karo ki chhat par kul kitna paani rukta hai aur kitne tiles kuch paani rakhte hain.**

```text
Input          Output
1              4 3
4 5
3 3 4 3 3
3 1 2 0 4
3 2 5 1 3
3 2 3 3 3
```

Neeche ki row me oonchai 2 ka kinare ka tile hai, rim me ek gap. Har andar ka tile jo 2 se upar chadhe bina us gap tak pahunch sakta hai, sirf level 2 tak paani rakh sakta hai. Oonchai 1 wala tile 1 unit rakhta hai, oonchai 0 wala 2 units, aur uske neeche ka oonchai 1 wala 1 unit: 3 tiles par 4 units. Oonchai 5 wala tile aur oonchai 2 wale do andar ke tiles sookhe rehte hain.

## Samasya samjho

Turant code par mat koodo. Grid par paani simulation ki samasya jaisa lagta hai, aur simulation lagbhag sahi karna aasan hai. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me kisi bhi "grid par paani" wali samasya ka pehla sawaal hai: **kaunse cells padosi hain?** Chaar (side share karne wale) ya aath (kono wale bhi)? Jawab result badal deta hai, aur hamare tests galat wale ko pakadne ke liye bane hain.

Chalo statement ko uske **key hisson** me todte hain:

- Chhat tile oonchaiyon ka `r × c` grid hai.
- Paani sirf un tiles ke beech chalta hai jo **side** share karte hain: upar, neeche, baayein, daayein.
- Paani chhat se sirf **kinare** se nikalta hai: pehli ya aakhri row ya column.
- Har tile ko ek **water level** `L` milta hai: wo sabse neechi oonchai jis par us par khada paani phir bhi chhat se nikalne ka raasta paa leta.
- Tile `L − h` units rakhta hai agar `L > h`, warna kuch nahi. Kinare ke tiles kabhi paani nahi rakhte.
- **Kul paani** aur **geele tiles ki ginti** print karo.
- `t` chhatein, har ek alag.

Wo level theek kya hai? Tile se kinare tak ek raasta socho. Level `L` par khada paani raaste par tabhi beh sakta hai jab raaste ka koi tile `L` se ooncha na ho. To tile ka water level hai

`L = the smallest, over all paths to the edge, of the highest tile on the path`

jisme tile khud aur kinare ka tile bhi gine jaate hain. Ise **minimax path** kehte hain: maximum ko minimum karo. Ye paribhasha yaad rakho; neeche ka har tareeka yahi nikaalta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def trapped_water(h):
    # h[i][j]: the height of the tile in row i, column j
    # return: (total water units, number of tiles that hold water)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek grid leta hai aur do numbers lautata hai.

### Input ke baare me sawaal

- Chhat kitni badi hai? Poori file me kul **`10^5` tiles tak**, kisi bhi shakal me: `1 × 100000`, `316 × 316`, aur aise.
- Kya chhat ek row ya ek column ki ho sakti hai? **Haan.** Tab har tile kinare par hai, aur jawab `0 0` hai.
- Tiles kitne oonche hain? **0 se `10^6`.**
- Kya oonchaiyaan repeat ho sakti hain? **Haan**, aksar. Sapaat hisse aam hain.

### Paani ke baare me sawaal

- Kya paani upar ki taraf beh sakta hai? **Nahi.** Level `L` ka paani `L` se neeche ke har jude tile ko dhakta hai.
- Kya paani kone par milne wale do tiles ke beech ris sakta hai? **Nahi.** Statement sirf side share karne wale tiles jodta hai.
- Kya jis tile ki oonchai uske level ke barabar hai wo geela gina jaata hai? **Nahi.** Wo `L − h = 0` units rakhta hai.
- Kya baarish ka kram maayne rakhta hai? **Nahi.** Hum bahut lambi baarish ke baad ki aakhri haalat dekhte hain.

### Kinare ke baare me sawaal

- Kinare ke tiles kaunse hain? Row 0, row `r − 1`, column 0 ya column `c − 1` ka har tile. Chaaron kone bhi kinare ke tiles hain, par wo kabhi kisi andar ke tile ko side se nahi chhoote.
- Kya kinare ka tile paani rakh sakta hai? **Nahi.** Us par ka paani hamesha chhat se utar sakta hai.
- Kya neecha kona maayne rakhta hai? **Sirf 8 padosiyon ke saath.** 4 padosiyon ke saath kone ke dono padosi kinare ke tiles hain, to kona kabhi kisi andar ke tile ka nikalne ka raasta nahi ban sakta.

### Kaam ke kram ke baare me sawaal

- Kya tiles padhne ke kram me, row by row, nikaal sakte hain? **Seedhe nahi.** Tile ka level door ke tiles par nirbhar ho sakta hai, kisi bhi disha me. Neeche ka brute force chhat ko row by row padhta hai, aur iske badle bahut saare dohraaye sweeps deta hai.
- Kya **koi** kram hai jisme har tile ek baar me hamesha ke liye tay ho sake? **Haan**, aur use dhoondhna hi poori samasya hai: badhte water level ka kram, rim se shuru karke.
- Kya chhatein kuch share karti hain? **Nahi.** Har chhat naye heap aur naye `seen` table se shuru hoti hai. Hamari files me `10^4` tak chhoti chhatein hain, to pichhli chhat ka bacha hua turant dikh jaata hai.

### Output ke baare me sawaal

- Kul paani: lagbhag `10^5 · 10^6 = 10^11` tak, `2147483647` se bahut upar. **64-bit.**
- Geele tiles ki ginti: andar ke tiles ki ginti tak, `(r − 2)(c − 2)`.
- Jab kuch na ruke to dono numbers 0 hain.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. 8 padosiyon ke saath doosre sample ki teesri chhat 38 units ki jagah bilkul paani nahi rakhti.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain.

```text
5 5 5
5 1 5        ->  4 1
5 5 5
```

**Kyun ye example?** Ye sabse aasan katora hai: ek andar ka tile, oonchai 5 se ghira. Uska level 5 hai, to wo `5 − 1 = 4` units rakhta hai.

```text
5 5 5 5 5
5 1 5 1 5
5 1 5 1 0    ->  0 0
5 1 1 1 5
5 5 5 5 5
```

**Kyun ye example?** Ye do band talaab jaisa dikhta hai, ek column 1 me aur ek column 3 me. Row 1, column 1 ke tile se kisi bhi seedhi row ya column me dekho, har disha me oonchai 5 milti hai. Par oonchai 1 ke tiles ek **U-shape channel** banate hain: column 1 me neeche, row 3 me aar-paar, column 3 me upar, aur row 2 ke oonchai 0 wale kinare ke tile se bahar. To channel ka har tile beh jaata hai, aur kuch nahi rukta. Paani **mude** raaste chalta hai.

```text
3 3 3 3
3 3 1 3      ->  3 2
3 2 3 3
3 3 3 3
```

**Kyun ye example?** Do neeche tiles sirf kone par milte hain. 4 padosiyon ke saath har ek akela oonchai 3 se ghira hai: 2 tiles par `2 + 1 = 3` units. 8 padosiyon ke saath wo jud jaate, jo yahan phir bhi wahi jawab deta, par doosre sample ki teesri chhat me, jahan rim ke kone 0 hain, kono se judna sab baha deta.

```text
4 4 4 4 4
4 1 1 1 4
4 1 9 1 4    ->  24 8
4 1 1 1 4
4 4 4 4 4
```

**Kyun ye example?** Talaab ke beech oonchai 9 ka ek tapu khada hai. Tapu sookha rehta hai, aur uske aas-paas ke 8 tiles level 4 tak bharte hain: `8 · 3 = 24` units. Ooncha andar ka tile water level nahi badhata; sirf rim tay karta hai.

```text
5 5 5 5
5 2 3 5      ->  10 4
5 3 2 5
5 5 5 5
```

**Kyun ye example?** Ek talaab, par uska farsh oonch-neech hai. Chaaron andar ke tiles level 5 par ek hi paani ki sateh share karte hain, to gehre tiles 3 units aur uthle 2 rakhte hain: `3 + 2 + 2 + 3 = 10`. Level talaab ka hai, har tile ke farsh ka nahi.

Haath se chalane ke liye hum pehla sample lenge: usme rim me gap hai, paani jo mude raaste se gap tak pahunchta hai, sookhe andar ke tiles, aur ek ooncha andar ka tile.

Kuch observations:

- Tile ka water level ek **minimax path** value hai: kinare tak ke saare raaston me sabse chhota mumkin "sabse ooncha tile".
- Har kinare ke tile ka level = uski apni oonchai: wo pehle se kinare par hai.
- **Poore rim ka sabse neecha tile** sabse zyada maayne rakhta hai: andar ka koi bhi paani jo chadhe bina usse mil sake, uski oonchai tak beh jaayega.
- Tile ka level kam se kam uski apni oonchai hai, aur zyada se zyada kisi padosi ka level, agar wo tile ki oonchai se zyada ho. Formula me: har andar ke tile ke liye `L(x) = max(h(x), min over neighbours y of L(y))`.

### Brute force

Chalo index 0 se shuru karte hain. Upar ka formula ek seedha tareeka deta hai: har andar ke tile ko level "infinity" par aur har kinare ke tile ko uski oonchai par shuru karo, phir chhat ko row by row sweep karo aur har andar ke tile ke liye set karo

`level = max(height, smallest level among the 4 neighbours)`

Poore sweeps dohraao jab tak kuch na badle. Har sweep levels ko sirf neeche la sakta hai, aur levels kabhi sahi values se neeche nahi jaate, to ye sahi jawab par rukta hai.

```python
changed = True
while changed:
    changed = False
    for i in range(1, rows - 1):
        for j in range(1, cols - 1):
            best = min(lev[i - 1][j], lev[i + 1][j], lev[i][j - 1], lev[i][j + 1])
            v = max(h[i][j], best)
            if v < lev[i][j]:
                lev[i][j] = v
                changed = True
```

Chalo ise pehle sample par index 0 se chalate hain. Andar ke tiles rows 1 aur 2, columns 1, 2 aur 3 par hain, oonchaiyaan `1 2 0` aur `2 5 1`. Levels infinity (`∞` likha) se shuru hote hain.

```text
sweep 1, row 1:  (1,1): neighbours 3, ∞, 3, ∞  -> max(1, 3) = 3
                 (1,2): neighbours 4, ∞, 3, ∞  -> max(2, 3) = 3
                 (1,3): neighbours 3, ∞, 3, 4  -> max(0, 3) = 3
sweep 1, row 2:  (2,1): neighbours 3, 2, 3, ∞  -> max(2, 2) = 2
                 (2,2): neighbours 3, 3, 2, ∞  -> max(5, 2) = 5
                 (2,3): neighbours 3, 3, 5, 3  -> max(1, 3) = 3
sweep 2, row 1:  (1,1): neighbours 3, 2, 3, 3  -> max(1, 2) = 2   changed
                 (1,2): neighbours 4, 5, 2, 3  -> max(2, 2) = 2   changed
                 (1,3): neighbours 3, 3, 2, 4  -> max(0, 2) = 2   changed
sweep 2, row 2:  (2,3): neighbours 2, 3, 5, 3  -> max(1, 2) = 2   changed
sweep 3:         nothing changes, stop
```

(Padosi upar, neeche, baayein, daayein ke kram me likhe hain.) Aakhri levels `2 2 2` aur `2 5 2` hain. Paani `(2 − 1) + (2 − 2) + (2 − 0) + (2 − 2) + (5 − 5) + (2 − 1) = 4` hai, 3 tiles par: expected `4 3`.

Dekho kya hua: neecha level 2 neeche ke gap se aaya aur row 1 tak chadhne ke liye use **doosra sweep** chahiye tha, kyunki sweep upar se neeche chalta hai. Jo jaankari sweep ke **ulat** jaani ho, wo har sweep me sirf ek kadam chalti hai. Baar-baar mudne wale ghumaavdaar channel par iska matlab channel ke har kadam par ek poora sweep. Hamare `maze` anti test me lagbhag `10^5` tiles ki chhat par hazaaron kadam ka channel hai: arabon kadam. Ye hamara `solutions/brute.py` hai; iski C++ copy time se bahar ho jaati hai.

Kitne sweeps lag sakte hain? Har sweep neeche level ko har raaste par kam se kam ek tile aage le jaata hai, to `r · c` se zyada sweeps kabhi nahi chahiye; aur aage-peeche ghoomne wale channel par sach me channel ke har us tile par lagbhag ek sweep chahiye jo sweep ki disha ke ulat chalta hai. `315 × 315` tiles ke hamare `maze` test me lagbhag 150 channel rows hain, unme aadhi daayein se baayein chalti hain, har ek lagbhag 300 tiles lambi: `10^5` tiles ke hazaaron sweeps.

Do aur "brute" ideas ka naam lena layak hai. Har andar ke tile ke liye kinare tak uska sabse achha raasta khojo: sahi, par `10^5` tiles ke saath `O((r · c)^2)`. Ya baarish ko unit by unit simulate karo: oonchaiyaan `10^6` tak hain, to ye bekaar hai. Sab ek hi kaam baar-baar karte hain.

Chalo **complexity ke dabbe** dekhte hain:

- `O(r · c · log(r · c))`: har tile par ek heap push aur pop.
- `O(r · c)`: har tile ek baar, `O(1)` kaam; sirf tab mumkin jab bina sort kiye tiles ko sahi kram me dekh sakein.
- `O((r · c)^2)`: jo hamare paas sabse bure case me hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. **Rim ke sabse neeche tile** wala observation hi batata hai ki shuru kahan se karna hai.

### Optimal

**Galat raasta: seedhi lines me socho.** Ek row ke pillars ke beech paani ke liye, kisi jagah ka level uske baayein ke sabse oonche aur daayein ke sabse oonche pillar me chhota hai. 2D me bhi yahi karna bahut lubhaata hai: tile ka level chaar "baayein / daayein / upar / neeche ka sabse ooncha tile" me sabse chhota.

Ise U-shape channel wale example par chalao. Row 1, column 1 ke tile ke liye baayein sabse ooncha 5 hai, daayein 5, upar 5, neeche 5. To uska level 5 hota, aur wo 4 units rakhta. **Lekin ye galat jawab hai!** Paani mude channel se oonchai 0 ke kinare ke tile tak nikal jaata hai. Auzaar ke thaile ke liye seekh: **2D me paani koi bhi raasta leta hai, sirf seedhi lines nahi; level raaston ki property hai, to use graph wale tareeke se nikaalo.**

To chalo raaston ke baare me sochte hain. Mukhya idea ye hai. **Rim ka sabse neecha tile dekho**, maan lo uski oonchai `b` hai. Us tile ka koi bhi andar ka padosi `x` lo.

- Agar `h(x) < b`, to `x` ka paani rim tile se nikal sakta hai, to uska level zyada se zyada `b` hai. Kya ye `b` se kam ho sakta hai? `x` se kinare tak ka har raasta kisi rim tile se nikalta hai, aur har rim tile kam se kam `b` ooncha hai. To kisi bhi raaste ka sabse ooncha tile kam se kam `b` hai. `x` ka level **theek `b`** hai, aur `x` `b − h(x)` units rakhta hai.
- Agar `h(x) ≥ b`, to rim tile se hokar raaste ka sabse ooncha tile `h(x)` hai, aur koi raasta `h(x)` se behtar nahi ho sakta kyunki wo `x` se shuru hota hai. `x` ka level theek `h(x)` hai: wo **sookha** rehta hai.

Dono tarah, ab hume `x` ka level pakka pata hai. Aur yahi sundar hissa hai: `x` ab **rim ke naye tukde** ki tarah kaam kar sakta hai, oonchai = uska level. Aur andar ka paani jo `x` tak pahunche, theek us level ki deewar dekhta hai. To hum `x` ko rim me jod kar dohra sakte hain: (naye) rim ka sabse neecha tukda lo, uske na dekhe padosi dekho, unke levels tay karo, unhe jodo.

Ye theek **rim ke tukdon ka min-heap** hai, unke level se:

1. Har kinare ke tile ko `(its height, row, col)` ke roop me push karo aur seen mark karo.
2. Sabse neecha `(level, i, j)` pop karo.
3. Uske 4 padosiyon me se har na dekhe `(x, y)` ke liye: use seen mark karo. Agar `h(x, y) < level`, to wo `level − h(x, y)` units rakhta hai, aur **usi** level ke saath rim me judta hai. Warna apni **oonchai** ke saath rim me judta hai.
4. Heap khaali hone tak dohraao.

Padosi ko pehli baar dekhte hi tay karna sahi kyun hai? Kyunki hum hamesha **sabse neeche** rim tukde se badhte hain. Jab level `ℓ` ka tukda pop karte hain, heap me bacha har rim tukda kam se kam `ℓ` hai. Padosi `x` abhi ke rim se ghira hai; nikalne ke liye `x` ka har raasta rim ko kahin paar karta hai, kam se kam `ℓ` level ke tukde par. To `x` ke liye sabse achha mumkin "sabse ooncha tile" `max(h(x), ℓ)` hai, aur pop hue tukde se hokar raasta use paata hai. Ye wahi argument hai jo pehle rim tile ke liye tha, dohraya hua.

### Dijkstra se tulna

Dono ko saath rakhna madad karta hai.

```text
                      Dijkstra (shortest path)        roof water (this problem)
start                 the source, distance 0          every edge tile, at its height
value of a path       sum of edge lengths             highest tile on the path
extend p to x         dist(p) + w(p, x)               max(level(p), h(x))
heap key              distance                        water level
settled when          popped                          first seen (pushed)
```

Asli fark sirf aakhri row ka hai. Dijkstra me node behtar-behtar distances ke saath kai baar push ho sakta hai, aur pop hone par tay hota hai. Yahan `x` ki value sabse chhoti key se pehli baar dekhte hi pata hai, to hum use turant tay karte hain aur dobara kabhi push nahi karte. Isiliye push ke waqt ek `seen` mark kaafi hai.

### Pehli mulaqat hi aakhri kyun hai

Chalo invariant dhyaan se likhte hain, kyunki poora tareeka isi par tika hai. Dekhe gaye tiles ke set ko `S` kaho. Hamara daava hai ki har pal:

1. `S` ke har tile ke paas pehle se uska **sahi** water level hai (jis value se push hua, ya kinare ke tiles ke liye unki oonchai).
2. Heap me theek `S` ke wo tiles hain jinke na dekhe padosi ho sakte hain, unke sahi level se.

Shuru me `S` rim hai, aur dono baatein sach hain: kinare ke tile ka level uski oonchai hai. Ab maan lo hum `(ℓ, p)` pop karte hain, sabse chhoti key, aur ek na dekhe padosi `x` ko dekhte hain. `x` se kinare tak ka har raasta na dekhe hisse se shuru hota hai aur kabhi na kabhi `S` ke kisi tile par kadam rakhta hai. `x` se raaste par chalo aur pehle tile `q` par ruko jo `S` me hai; `q` se theek pehle ka tile abhi na dekha hai. Kya `q` pehle pop ho chuka ho sakta hai? Nahi: jab tile pop hota hai, uske saare padosi dekhe ho jaate hain, aur `q` se pehle ka tile abhi na dekha hai. To `q` abhi heap me hai (ya wo khud `p` hai, jiska level `ℓ` hai), aur kyunki `ℓ` sabse chhoti key hai, `level(q) ≥ ℓ`. `q` se nikalne wale `x` ke paani ko kam se kam `level(q) ≥ ℓ` oonchai tak pahunchna hoga. To `x` ka level kam se kam `max(h(x), ℓ)` hai. Aur raasta `x → p → (p's best way out)` theek `max(h(x), ℓ)` paata hai. To `level(x) = max(h(x), ℓ)`, jo wahi key hai jo hum push karte hain. Dono baatein phir bhi sach hain, aur induction se ant tak sach rehti hain.

Ye Dijkstra ke saboot jaisa hi tark hai: heap ki sabse chhoti key behtar nahi ho sakti, kyunki andar aane ka har doosra raasta kam se kam utni hi badi key se guzarta hai.

Agar ye tumhe Dijkstra ke shortest paths ki yaad dilata hai, to sahi hai: ye Dijkstra hai jisme "edges ka jod" ki jagah "path length = the highest tile on the path" hai. Heap hamesha sabse saste jaane hue kinare ko pehle badhata hai, to har value set hote hi pakki hai.

**Doosra galat raasta: push karte waqt level bhoolna.** Tile `x` ko level `ℓ` tak paani se bharne ke baad `x` ko apni oonchai `h(x)` ke saath push karna lubhaata hai, kyunki "wahi tile ki oonchai hai". Ise pehle sample par chalao: `(1, 1)` ka oonchai 1 wala tile level 2 tak bharta hai aur `(1, 1, 1)` ke roop me push hota hai. Ab wo rim ka sabse neecha tukda hai, to agla wahi pop hota hai, aur uska padosi `(1, 2)` oonchai 2 level 1 se compare hota hai: neeche nahi, to 2 par wall banta hai. Ye sanyog se sahi hai. Par aage dekho: `(1, 3)` ka oonchai 0 wala tile level 2 tak bharta hai aur `(0, 1, 3)` ke roop me push hota hai; uska padosi `(2, 3)` oonchai 1 tab level 0 se compare hota hai, "sookha" rehta hai, aur total 4 ki jagah 3 aata hai. **Lekin ye galat jawab hai!** Bhare tile ki paani ki sateh level `ℓ` par hai, aur wahi sateh agle tile ki deewar hai. Seekh: **bhara tile paani ke level par deewar hai, apne farsh par nahi.**

Tile ko **push** karte waqt seen kyun mark karte hain, pop karte waqt kyun nahi? Kyunki us pal uska level pehle se pakka hai, jaisa abhi dikhaya. Agar pop tak rukte, to pop hone se pehle wahi tile kisi aur rim tukde se dobara pahuncha ja sakta, do baar push hota aur uska paani do baar gina jaata. Push ke waqt mark karna heap ko chhota bhi rakhta hai: har tile usme theek ek baar aata hai, to heap me kabhi `r · c` se zyada entries nahi hoti.

Ek **recap**:

1. Saare kinare ke tiles unki oonchai ke saath min-heap me jaate hain; unhe seen mark karo.
2. Sabse neecha level pop karo; har na dekha 4-padosi tay karo: level tak geela (level ke saath push) ya sookha (apni oonchai ke saath push).
3. Paani 64 bits me jodo aur geele tiles gino.

Ye raha pseudocode:

```text
heap = all edge tiles as (h, i, j); mark them seen
water = 0, wet = 0
while heap is not empty:
    (level, i, j) = pop the smallest
    for each of the 4 neighbours (x, y) inside the roof and not seen:
        mark (x, y) seen
        if h[x][y] < level:
            water = water + level - h[x][y]; wet = wet + 1
            push (level, x, y)
        else:
            push (h[x][y], x, y)
return water, wet
```

Chalo ise pehle sample par haath se chalate hain. Heap 14 kinare ke tiles se shuru hota hai. Unki oonchaiyaan 3 aur 4 hain, sirf neeche ki row ka `(3, 1)` wala tile oonchai 2 ka hai. Hum sirf wo pops likhte hain jo kisi andar ke tile tak pahunchte hain.

```text
pop (2, 3,1)   neighbour (2,1) h 2: not lower than 2 -> dry wall, push (2, 2,1)
pop (2, 2,1)   neighbour (1,1) h 1: lower -> holds 1, water 1, wet 1, push (2, 1,1)
               neighbour (2,2) h 5: dry wall, push (5, 2,2)
pop (2, 1,1)   neighbour (1,2) h 2: not lower -> dry wall, push (2, 1,2)
pop (2, 1,2)   neighbour (1,3) h 0: lower -> holds 2, water 3, wet 2, push (2, 1,3)
pop (2, 1,3)   neighbour (2,3) h 1: lower -> holds 1, water 4, wet 3, push (2, 2,3)
pop (2, 2,3)   no unseen neighbour
... the rest of the pops (levels 3, 4 and 5) find no unseen tile
answer 4 3
```

Level 2 `(3, 1)` ke gap se aaya aur poore andar ke hisse me fail gaya, kyunki oonchai 5 wale tile ke alawa har andar ka tile 2 se upar chadhe bina pahuncha ja sakta tha. Heap ne ek pass me, sahi kram me, wo kiya jo sweeps ne teen pass me kiya. Ye bhi dekho ki kaunse tiles ki kabhi zaroorat nahi padi: oonchai 3 aur 4 ke baaki 13 kinare ke tiles baad me pop hue aur har padosi pehle se dekha paaya. Unki oonchai ka koi matlab nahi tha, kyunki ek neecha raasta maujood tha. Agar neeche ka gap 2 se 3 kar diya jaata, to poora andar ka hissa 3 tak bharta, aur jawab badal kar `(3 − 1) + (3 − 2) + (3 − 0) + (3 − 2) + (3 − 1) = 9` units 5 tiles par ho jaata.

Ab U-shape channel, jahan seedhi lines fail hui thi. Rows aur columns 0 se gine hain; rim oonchai 5 hai sirf kinare ke tile `(2, 4)` ko chhodkar jo oonchai 0 hai.

```text
pop (0, 2,4)   neighbour (2,3) h 1: not lower than 0 -> dry wall, push (1, 2,3)
pop (1, 2,3)   neighbour (1,3) h 1: not lower -> wall, push (1, 1,3)
               neighbour (3,3) h 1: not lower -> wall, push (1, 3,3)
               neighbour (2,2) h 5: wall, push (5, 2,2)
pop (1, 1,3)   neighbour (1,2) h 5: wall, push (5, 1,2)
pop (1, 3,3)   neighbour (3,2) h 1: not lower -> wall, push (1, 3,2)
pop (1, 3,2)   neighbour (3,1) h 1: not lower -> wall, push (1, 3,1)
pop (1, 3,1)   neighbour (2,1) h 1: not lower -> wall, push (1, 2,1)
pop (1, 2,1)   neighbour (1,1) h 1: not lower -> wall, push (1, 1,1)
... everything else is already seen
answer 0 0
```

Heap ne channel ko kadam-kadam follow kiya, hamesha level 1 par, mod ke chaaron taraf, aur channel ka har tile sookha nikla. Koi seedhi line shaamil nahi thi: heap ko dishaon ki parwaah nahi, sirf sabse neeche rim tukde ki.

Aur talaab me tapu, rim oonchai 4, beech me tapu 9:

```text
pop (4, edge)  the 8 tiles of height 1 next to the rim are reached one by one:
               each is lower than 4 -> holds 3, pushed with level 4
pop (4, ...)   from a filled tile at level 4, the island (2,2) h 9:
               not lower -> dry wall, push (9, 2,2)
answer 24 8
```

Tapu level 4 ke paani se pahuncha jaata hai aur bas ek oonchi deewar ban jaata hai jiski kisi ko zaroorat nahi. Oonche andar ke tiles kabhi water level nahi badhate; sirf nikalne ka sabse neecha raasta tay karta hai.

Chalo doosre sample ki teesri chhat bhi chalate hain, paanch gaddhe jo sirf kono par milte hain:

```text
rim: 9 everywhere except the corners (0,0) and (4,4), which are 0
pop (0, 0,0)    neighbours (0,1) and (1,0) are edge tiles, already seen
pop (0, 4,4)    the same
pop (9, ...)    from the rim at 9, every inner tile is reached:
                tiles of height 9 become walls at 9,
                tiles of height 1 hold 8, tiles of height 2 hold 7
answer 38 5
```

Oonchai 0 ke kone kabhi kisi andar ke tile tak nahi pahunchte, kyunki kone ke tile ka koi andar ka padosi side share nahi karta. 8 padosiyon ke saath kona `(0, 0)` gaddhe `(1, 1)` tak tirchha pahunchta, phir gaddhe `(2, 2)` tak, aur aage, aur paanchon gaddhe beh jaate.

**Bacha masla #1: sirf 4 padosi.** Dishaon ki list me theek chaar entries hain. Hamare `pits` tests me neeche kone aur tirchhe milne wale gaddhe hain.

**Bacha masla #2: overflow.** Hamare anti test me ek bada katora lagbhag `8 · 10^10` units rakhta hai. `water` ko 64 bits me rakho.

**Bacha masla #3: chhoti chhatein.** Ek ya do rows (ya columns) ke saath har tile kinare par hai. Loop phir bhi chalta hai: shuru me saare tiles dekhe hain, koi andar ka tile kabhi nahi pahuncha jaata, aur jawab `0 0` hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya shuru me **saare** kinare ke tiles apni oonchai ke saath push aur seen mark hote hain? Haan.
- Kya tile **push hote waqt** seen mark hota hai, pop hote waqt nahi? Haan, to koi tile heap me do baar nahi aata.
- Kya theek **4** dishaayein use karte hain? Haan.
- Kya bhara tile **level** ke saath, aur sookha tile apni **oonchai** ke saath push hota hai? Haan.
- Kya `water` **64-bit** hai? Haan.
- Kya `level − h` sirf `h < level` par juda jaata hai, taaki `h == level` wala tile geela na ho? Haan.
- Java ke `PriorityQueue` ko ek comparator milta hai jo level `Integer.compare` se aur phir row aur column compare karta hai, taaki kram C++ aur Python ke tuples jaisa ho. Oonchaiyaan zyada se zyada `10^6` hain, to ghatane wala comparator yahan overflow nahi hota, par `Integer.compare` wo aadat hai jo kabhi fail nahi hoti.
- C aur JavaScript me `(level, cell)` pairs ka ek chhota haath se likha min-heap hai, cell `row · cols + col` ke roop me.

[[code-tabs]]

> **Note:** Grid ki samasya draw karne par bahut aasan ho jaati hai. Code padhne se pehle pehla sample kaagaz par lo, rim rangon, aur tiles ko us kram me rangon jisme heap unhe tay karta hai. Kram khud draw karna, sirf padhne ki jagah, "sabse neeche rim tukde se badho" wala idea yaad rakhwata hai.

> **Note:** Dekho loop kitna chhota hai: pop, chaar padosi dekho, har ek tay karo. Asli kaam ye dekhna tha ki rim ka sabse neecha point apne padosi tay karta hai, aur tay hua tile rim ka hissa ban jaata hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Level 2 neeche ki row ke gap se aata hai; har andar ka tile ek baar tay hota hai, geela ya wall.

[[visual:roof-water-dry-run]]

### Time complexity kya hai?

Har tile ek baar push aur ek baar pop hota hai, aur heap ke har kaam ki cost `O(log(r · c))` hai. Har pop 4 padosi dekhta hai. Time complexity har chhat `O(r · c · log(r · c))` hai, aur poori file par lagbhag `10^5 · 17 ≈ 1.7 · 10^6` heap kadam. Sweep wale brute force ko hamare maze tests par arabon chahiye.

### Space complexity kya hai?

Heap `r · c` tak entries rakh sakta hai, aur `seen` table me `r · c` cells hain: `O(r · c)`.

Asal me heap sirf abhi ka rim rakhta hai, dekhe aur na dekhe hisson ke beech ki seema. Square chhat ke liye shuru me ye lagbhag `4 · 316 ≈ 1264` tiles hai, aur hissa badhne ke saath seema ki lambaai ke aas-paas rehta hai. Sirf ajeeb shakalein, jaise lamba ghumaavdaar channel, seema ko lamba banati hain.

### Dilchasp observations

- **Water levels minimax paths hain.** Kai grid problems me aisi path value chhupi hoti hai jo jod nahi hai: "raaste ka sabse neecha pul", "sabse kadi chadhai", "sabse oonchi deewar". Dijkstra ka idea, hamesha sabse saste kinare ko badhana, inke liye bhi chalta hai, jab tak raasta badhane se uski value kabhi chhoti na ho.
- **1D trick 2D me nahi chalti.** Ek row me paani sirf baayein ya daayein nikal sakta hai, to do chalte maxima kaafi hain. 2D me raaste mud sakte hain, aur seedhi line ke maxima zyada bharte hain. U-shape channel iska sabse chhota chitra hai.
- **Jo pata hai usse badho.** Shuru me hume sirf kinare ke levels pata hain. Heap jaane hue hisse ko andar ki taraf badhata hai, hamesha uske sabse neeche point se, to har naya tile hamesha ke liye tay hota hai.
- Tiles **badhte water level** ke kram me tay hote hain: pop hui keys kabhi neeche nahi jaati. Ye code ki ek jaldi self-check hai: chhoti chhat par pop hue levels print karo aur dekho ki wo sirf badhte hain.
- Heap **abhi ka rim** rakhta hai. Har pal dekhe gaye tiles ek hissa banate hain jisme kinara hai, aur heap uski andar ki seema rakhta hai. Sabse neecha seema ka tukda tay karta hai ki aage kya hoga.
- Wahi code shakal doosre "kinare se baadh" wale sawaal hal karti hai: kinare se `x` se upar chadhe bina kaunse tiles pahunche ja sakte hain, ya har andar ka tile sabse neechi kaunsi rim oonchai dekhta hai. Har tay tile par jo jodte ho wo badlo, aur heap baaki karta hai.
- Tile paani rakhta hai **iff** uska level uski oonchai se upar hai; apne level ke barabar wala tile sookha hai. Isse geeli ginti usi loop me ek line ka jod ban jaati hai.

### Aam galtiyan

- **Seedhi line ke maxima.** 1D paani ka formula 2D me zyada bharta hai. U-shape channel wala hamara edge test ise pakadta hai.
- **Bhare tile ko apni oonchai ke saath push karna.** Tab uske padosi bahut neechi deewar dekhte hain.
- **8 padosi.** Paani kono se risata hai jahan nahi ris sakta. Hamare `pits` tests ise pakadte hain. Doosre sample ki teesri chhat me oonchai 0 ka kona `(0, 0)` gaddhe `(1, 1)` tak tirchha level 0 ke saath pahunchta, gaddha kuch nahi rakhta, aur risaav tirchhe gaddhe se gaddhe tak failta.
- **Sirf pop par seen mark karna.** Tab ek tile alag levels ke saath kai baar push ho sakta hai, aur uska paani ek se zyada baar gina jaata hai.
- **Kuch kinare ke tiles bhoolna.** Shuru me chaaron sides push honi chahiye, kono samet; ek row ya column ke saath har tile kinare ka tile hai. Jis chhat ka akela gap daayein side par hai, jaise U-shape channel, wo aakhri column bhoolne wala loop jaldi dikha deti hai.
- **Total ke liye `int`.** Hamare bade katore `2147483647` se zyada units rakhte hain. Gehrai `10^6` par 3000 tiles ka ek gehra talaab hi kaafi hai.
- **Max-heap.** **Sabse oonche** rim tukde se pehle badhna tiles ko bahut oonche levels par tay karta hai: paani ne abhi apna sabse neecha raasta nahi dhoondha hota.
- **Kuch na badalne tak sweep karna.** Sahi hai, par hamare ghumaavdaar channel tests ise time se bahar kar dete hain.

### Tests kaise bane

Chhoti random chhatein sweep wale brute force se jaanchi gayi. Khaas shakalein har jaal ko nishana banati hain: `bowl` (neeche andar ke chaaron taraf ooncha rim, bahut paani), `leak` (rim me kuch neeche gap, taaki paani unhe mude raaston se dhoondhe), `maze` (ek lamba ghumaavdaar channel jo ek gap se behta hai: sweeps ka anti test), `pits` (gaddhe jo sirf kono par milte hain, rim par neeche kone: 8 padosiyon ka anti test), aur `terrace` (halki dhalaan, kai barabar oonchaiyon ke saath). Do anti tests lagbhag `8 · 10^10` aur `10^10` units rakhte hain, 32-bit seema se bahut upar.

### Edge cases jo hamare tests jaanchte hain

Ek tile, ek row, do rows, sabse chhota katora, sabse gehra akela tile (`10^6` units), sapaat chhat, neecha kona jo kuch nahi bahata, U-shape channel jo sab baha deta hai, kone par milne wale do gaddhe, talaab me tapu, apne level ke barabar tile, oonchai 3 par behne wala channel, alag gehrai wale talaab, chaar alag gaddhe, neeche kinare ke tile se behne wala ek gaddha aur uske paas ek jo nahi behta, `1 × 100000` jaisi lambi patli chhatein, aur ek file me `10^4` tak chhatein.

### Interview follow-ups

- "Agar poori chhat ke chaaron taraf oonchai `H` ki deewar ho jo kinare ke tiles par bhi paani roke, to jawab kya hai?" Tab bahar oonchai `H` ka ek ghera hai; kinare ke tiles ko key `max(H, h)` aur paani `max(0, H − h)` ke saath push karo, aur pehle jaisa chalo.
- "Har tile ka water level print karo." Ek `level` table rakho aur tile tay hote hi likho.
- "Chhat ke andar kuch diye gaye drains me bhi paani behta hai." Un drain tiles ko bhi shuru me push karo, unki oonchai ke saath (ya 0 ke saath agar drain sab le leta hai); baaki tareeka wahi.
- "8 padosi use karo." Dishaon ki list badlo; saboot ko parwaah nahi ki kaunse padosi allowed hain, jab tak niyam har jagah ek ho.
- "Oonchaiyaan ek-ek tile badalti hain, aur har badlaav ke baad sawaal poochha jaata hai." Har baar dobara nikaalne ki cost `O(r · c log(r · c))` hai; isse behtar karna mushkil samasya hai, aur ye kehna achha jawab hai.
- "Wo ek tile dhoondho jahan ek aur drain sabse zyada paani bachaaye." Har candidate aazmao aur dobara chalao, ya socho ki kaunse talaab ek hi sabse neecha raasta share karte hain. Achha jawab pehle simple idea ki cost batata hai.
- "Cubes ke 3D block ke liye wahi sawaal, jahan paani layers ke beech upar-neeche bhi beh sakta hai." Tareeka nahi badalta: kinara ab bahari sateh hai, aur har cell ke 4 ki jagah 6 padosi hain.
- "Chhat ek hi row hai." Tab bhi ye tareeka chalta hai, aur pillars ke beech paani ke classic two-pointer jawab se milta hai, jo code test karne ka achha tareeka hai.

**Reflection se seekh purane idea se judti hai: 1D "pillars ke beech paani" wala chalte maxima ka idea 2D me toot jaata hai kyunki paani mudta hai; ek min-heap jo rim ko hamesha uske sabse neeche point se badhata hai, Dijkstra ki tarah par "total lambaai" ki jagah "sabse ooncha tile" ke saath, har tile ko ek pass me uska sahi level deta hai.**
