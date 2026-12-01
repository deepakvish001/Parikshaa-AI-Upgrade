## Samasya

**Packets ki do chains, `a` se route A aur `b` se route B, dono time ke hisaab se sorted hain. Unhe relink karke time ke hisaab se sorted ek chain banao, jahan barabar time par route A ka packet pehle jaaye, aur nayi chain ke packet numbers print karo.**

```text
Input                 Output
7                     4 2 1 6 5 7 3
4 2
25 15 50 10 25 25 40
6 5 0 1 3 7 0
```

Route A `4 1 6 7` hai times `10 25 25 40` ke saath. Route B `2 5 3` hai times `15 25 50` ke saath. Packets 1 aur 6 (route A) packet 5 (route B) se pehle jaate hain kyunki teeno ka time 25 hai aur tie route A jeetta hai. Jab route A khatam hota hai, to packet 3 peeche aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho: "Kya main nayi list banaun, ya jo nodes mere paas hain unhe relink karun?" Statement relink kehta hai. Isse har step ke baare me sochne ka tareeka badalta hai: tum packets copy nahi kar rahe, tum arrows hila rahe ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **do chains** milti hain: route A `a` se shuru hota hai, route B `b` se, aur `next[i]` apne route par `i` ke baad wala packet hai.
- Har chain **pehle se sorted** hai time ke hisaab se. Barabar times saath-saath ho sakte hain.
- Hum baar-baar A ya B ka **front** packet le kar **ek chain** banate hain.
- Barabar time par **route A pehle jaata hai**. Yahi output tay karta hai.
- Hum **times** compare karte hain (node ke andar ki value) par **packet numbers** print karte hain (wo kaunsa node hai). Ye zaroori hai.
- Ek route **khaali** (`0`) ho sakta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int mergeRoutes(const vector<int>& tm, vector<int>& nxt, int a, int b) {
    // a and b walk along the two routes
    // tail is the last packet of the new route
    // link the earlier front behind tail, again and again
    // hang the leftover route behind tail
    // return the first packet of the new route
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (times, links, do pehle packets) aur bahar kya aata hai (jodi hui chain ka pehla packet). Har zaroori link pehle se `nxt` me hai; hum bas badalte hain ki unme se kuch kahan point karte hain.

### Input ke baare me sawaal

- Kya koi route khaali ho sakta hai? **Haan**, unme se ek. Dono nahi.
- Kya har route sorted hai? **Haan**, non-decreasing: time dohra sakta hai.
- Kya A ka koi time B ke kisi time ke barabar ho sakta hai? **Haan.** Wahin tie ka niyam kaam aata hai.
- Kya packet numbers time ke kram me hain? **Nahi.** Packet 4 packet 1 se pehle ka ho sakta hai.
- Kitne packets? **Kul `5 · 10^4` tak.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` packet numbers**, naye route ke kram me.
- Kya do outputs sahi ho sakte hain? **Nahi.** Tie ka niyam har jode ka kram tay karta hai.
- Kya kabhi kuch chhoot-ta hai? **Nahi.** Har packet naye route par theek ek baar aata hai.

> **Note:** "Times compare karo, numbers print karo" lesson wala value-versus-identity idea hai. Node ki ek pehchaan hai (yahan uska number, C++ me uska address) aur ek value (yahan uska time). Inhe mila dene se aisa program milta hai jo chalta hai aur `n` numbers print karta hai, bas galat kram me.

### Kya store karein

Input ek **array pool** hai: packet `i` node `i` hai, `tm[i]` uski value hai, `nxt[i]` uska `next` hai, aur `0` `null` hai. Hume teen chalte pointers chahiye:

- `a`: route A ka pehla packet jo abhi naye route par nahi hai;
- `b`: route B ke liye wahi;
- `tail`: ab tak naye route ka aakhri packet.

Aur ek madadgaar: naye route ke aage ek **dummy** packet, taaki "`tail` ke peeche jodo" bilkul pehle packet ke liye bhi chale. Pool me ye ek khaali index hai, `n + 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har packet number(time) ki tarah likha hai.

```text
A: 2(50)          B: 1(50)          ->  2 1
```

**Kyun ye example?** Ye tie wala sabse chhota case hai. Route A ka packet pehle jaata hai, chahe uska number bada ho. Ye "`<=` ki jagah `<`" aur "numbers compare karna" dono pakadta hai.

```text
A: 5(10)          B: 1(20) 2(30) 3(40) 4(50)   ->  5 1 2 3 4
```

**Kyun ye example?** Route A ek step ke baad khatam ho jaata hai, aur route B **poora** bach jaata hai. Code ko wo bacha hissa tail ke peeche latkana hoga.

```text
A: 4(10) 1(25) 6(25) 7(40)    B: 2(15) 5(25) 3(50)   ->  4 2 1 6 5 7 3
```

**Kyun ye example?** Ye pehla sample hai. Isme dono routes ki baari aati hai, 25 par teen-taraf tie hai, aur end me route B se bacha hissa hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Sab me sabse pehle ka packet **do fronts me se ek** hai, kyunki har route sorted hai: kisi front ke peeche kuch bhi us front se pehle ka nahi.
- Wo packet apne route se nikalne ke baad wahi sawaal phir aata hai, ek route ek chhota.
- Har step do times dekhta hai aur ek link badalta hai: `O(1)`.
- Jab ek route khaali ho, doosra pehle se ek sorted chain hai. **Ek link** use poora jod deta hai. Arrays ke saath tum baaki ek-ek karke copy karte; chain ke saath nahi.

### Brute force

Sabse seedha idea: thodi der links ko bhool jao. Dono routes par chal kar `(time, route, place, packet)` ki ek list banao aur sort karo.

```python
items = []
for route, head in ((0, a), (1, b)):
    cur, place = head, 0
    while cur != 0:
        items.append((tm[cur], route, place, cur))
        cur = nxt[cur]
        place += 1
items.sort()
```

Route A ka code 0 hai aur route B ka 1, to barabar time par A pehle sort hota hai. Place har route ka apna kram rakhta hai. Ye sahi hai, aur ek accha **checker** hai. Par iska kharcha `O(n log n)` hai, ye bhool jaata hai ki routes pehle se sorted hain, aur diye gaye packets ko relink karne ki jagah nayi list banata hai.

Ab complexity ki jaanch. Kya hum isse behtar kar sakte hain?

- `O(n)`: har packet ka ek step, har ek `O(1)` kaam. Hume `n` numbers print karne hain, to ye sabse accha mumkin hai.
- Upar wala observation step deta hai: do fronts compare karo, pehle wala lo. Koi search nahi.

To `O(n)` aur `O(1)` extra space target hai.

### Optimal

Chalo boxes aur arrows se ek packet haath se lete hain. Ab tak naya route `dummy -> 4` hai, to `tail = 4`. Fronts: `a = 1` (time 25), `b = 2` (time 15). B pehle ka hai, to packet 2 judta hai.

```text
before:  dummy -> [4] = tail          b -> [2] -> [5] -> [3] -> 0
after:   dummy -> [4] -> [2] = tail   b -> [5] -> [3] -> 0
```

Teen cheezein hui, isi kram me:

1. `nxt[tail] = b`: packet 4 ab packet 2 ki taraf point karta hai.
2. `tail = b`: naye route ka aakhri packet 2 hai.
3. `b = nxt[b]`: B ka front packet 5 par jaata hai.

Kya ye kram surakshit hai? Line 3 `nxt[2]` padhti hai. Lines 1 aur 2 ne `nxt[2]` nahi likha: line 1 ne `nxt[4]` likha. To `nxt[2]` me abhi bhi 5 hai, route B ke andar ka purana link. **Agla** round `nxt[2]` overwrite karega, jab packet 2 ke peeche kuch juda jaayega, par tab tak hum `b` ko uske aage le ja chuke honge. Ye phir se "overwrite se pehle padho" ka niyam hai, aur yahan teen lines ka kram use poora karta hai.

Agar hum `b = nxt[b]` pehle likhte to? Tab jodte waqt `b` 5 hota, aur packet 2 chhoot kar kho jaata. To kram rakho: **jodo, tail hilao, front hilao**.

```python
def merge_routes(tm, nxt, a, b):
    dummy = len(nxt) - 1
    tail = dummy
    while a != 0 and b != 0:
        if tm[a] <= tm[b]:
            nxt[tail] = a
            tail = a
            a = nxt[a]
        else:
            nxt[tail] = b
            tail = b
            b = nxt[b]
    nxt[tail] = a if a != 0 else b
    return nxt[dummy]
```

Chalo pehla sample haath se chalate hain. Route A: `4(10) 1(25) 6(25) 7(40)`. Route B: `2(15) 5(25) 3(50)`. Dummy index 8 hai.

```text
a  b  tm[a]  tm[b]  take  new route
4  2  10     15     A 4   4
1  2  25     15     B 2   4 2
1  5  25     25     A 1   4 2 1
6  5  25     25     A 6   4 2 1 6
7  5  40     25     B 5   4 2 1 6 5
7  3  40     50     A 7   4 2 1 6 5 7
0  3  -      -      rest  4 2 1 6 5 7 3
```

Aakhri row bacha hissa hai: `a` 0 hai, to `nxt[7] = 3`. Packet 3 route B ka aakhri packet tha, to uska `nxt` pehle se 0 hai, aur naya route sahi khatam hota hai. Function `nxt[8] = 4` lautata hai, aur walk `4 2 1 6 5 7 3` print karta hai. Match karta hai.

Rows 3 aur 4 tie ka niyam hain: `25 <= 25` packet 1 aur phir packet 6 ko packet 5 se pehle bhejta hai. `<=` ka `=` hi poora niyam hai.

Doosra sample jaldi: A `3(30) 1(35)`, B `2(5) 4(30)`. B ka 2 lo (5 pehle hai). Phir `30 <= 30`: A ka 3 lo, kyunki tie route A ko jaata hai, numbers kuch bhi hon. Phir `35` vs `30`: B ka 4 lo. Ab B khaali hai aur ek link packet 1 ko latka deta hai. Output `2 3 4 1`.

Ek aur run, jahan route B pehle khatam hota hai. A `4(20) 1(70) 2(80)` hai aur B `3(10)`.

```text
a  b  tm[a]  tm[b]  take  new route
4  3  20     10     B 3   3
4  0  -      -      rest  3 4 1 2
```

Ek round ke baad `b` 0 hai, to `nxt[3] = 4` poore route A ko ek saath latka deta hai: packets 4, 1 aur 2 saath aate hain kyunki unke apne links ko kisi ne nahi chhua. Dhyaan do ki yahan `tail` route B ka packet 3 hai aur bacha hissa route A hai, to jo program bache hisse ki line bhool jaata hai wo sirf `3` print karta hai. Jab bacha hissa `tail` ke apne route par ho, to wahi program kismat se sahi jawab print karta. Apne tests me dono case rakho.

> **Note:** Bacha hissa **ek** assignment leta hai, koi loop nahi. Arrays merge karne se yahi bada fark hai. Jo chain pehle se sorted hai use uske pehle node se joda ja sakta hai, aur uske peeche sab kuch saath aa jaata hai.

Ye hamesha sahi kyun hai? Har round se pehle: dummy se `tail` tak ki chain me ab tak ke sabse pehle ke packets sahi kram me hain, aur `a` aur `b` bache hue ke fronts hain. Pehle wala front bache hue sab me sabse pehle ka hai (har route sorted hai), aur tie par route A ka front wahi hai jo niyam chahta hai. Use `tail` ke peeche jodna vaakya ko sach rakhta hai. Jab ek route khaali ho, to bacha hua sab doosra route hai, pehle se kram me, to ek link kaam poora kar deta hai.

Ab teen galat raaste jo dekhne layak hain.

**Galat raasta 1: `<=` ki jagah `<`.** Pehle sample par `25` vs `25` par test `25 < 25` false hai, to route B ka packet 5, 1 aur 6 se pehle jaata hai. Naye route par times abhi bhi sorted hain, to ye sahi dikhta hai, par numbers galat hain. **Seekh: jab tie ka niyam ho, to `<` ya `<=` ek faisla hai. Ise soch kar lo.**

**Galat raasta 2: bache hisse ke liye koi line nahi.** Ye bug chalaak hai kyunki kabhi-kabhi pass ho jaata hai. Loop ke baad `tail` ke paas apne route ka purana link hai. Agar bacha hissa `tail` ke route par hai, to wo purana link sanyog se usi ki taraf point karta hai, aur output sahi hai. Pehle sample par `tail` route A ka packet 7 hai aur bacha hissa route B ka packet 3; `nxt[7]` abhi bhi 0 hai, aur packet 3 gayab ho jaata hai. **Seekh: jo bug is par nirbhar hai ki kaunsi taraf khatam hui, use aise tests chahiye jahan har taraf khatam ho. Bache hisse ki line hamesha likho.**

**Galat raasta 3: numbers compare karna.** `if (a <= b)` packets ke **numbers** compare karta hai: wo kaunsa node hai. Samasya ko `tm[a] <= tm[b]` chahiye: node ke andar kya hai. Asli nodes ke saath ye wahi galti hai jo `p->val` aur `q->val` ki jagah do pointers (addresses) compare karna. Doosre sample par ye kismat se pehle packet 2 leta hai, phir 3 ko 4 se compare karke 3 leta hai, phir 1 ko 4 se compare karke 1 (time 35) ko 4 (time 30) se pehle leta hai. **Seekh: pehchaan aur value alag cheezein hain. Value node ke andar rehti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dummy ke liye khaali jagah hai, aur kya `tail` wahin se shuru hota hai? Haan.
- Kya comparison `tm[a] <= tm[b]` hai, times par, `=` ke saath? Haan.
- Har branch me: jodo, tail hilao, front hilao, isi kram me? Haan.
- Loop ke baad kya bacha hissa ek assignment se juda hai? Haan.
- Kya hum `nxt[dummy]` lautate hain? Haan. `tail` lautane se walk naye route ke end se shuru hota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek packet hai jo route A ya route B se naye route me judta hai, aur phir wo akela link jo bache hisse ko jodta hai.

[[visual:milk-dry-run]]

### Time complexity kya hai?

Loop ka har round `a` ya `b` ko ek packet aage le jaata hai, to zyada se zyada `n` rounds hain, har ek `O(1)`. Bacha hissa ek step hai. Aakhri walk `n` packets print karta hai. Time complexity `O(n)` hai.

### Space complexity kya hai?

Input arrays ke alawa hum `a`, `b`, `tail` aur ek dummy slot rakhte hain: `O(1)` extra space. Koi packet copy nahi hota. Relink karne ka yahi matlab hai.

### Dilchasp observations

- Naye route ka har link ya to purana link hai ya `nxt[tail] = …` se likha gaya. Hum zyada se zyada `n + 1` links likhte hain.
- Merge kabhi koi packet nahi hilata. Wo sirf badalta hai ki har `next` kis packet ki taraf point kare.
- Jab ek route bahut chhota ho, loop jaldi khatam hota hai aur lamba baaki hissa muft me aata hai. Example `A: 5(10)` me loop ek baar chalta hai aur B ke chaar packets ek link ka kharcha karte hain.
- Ye bilkul linked lists ke merge sort ke andar wala merge hai. List par merge sort ko koi extra array nahi chahiye, kyunki merge copy karne ki jagah relink karta hai.
- Agar dono route heads asli pointers hote, to dummy stack par ek `Node dummy;` hota aur `tail` `&dummy` se shuru hota. Dummy sirf merge ke dauraan jeeta hai; hum `dummy.next` lautate hain.
- Merge **stable** hai: barabar time wale packets ye kram rakhte hain "pehle A ke sab, A ke kram me, phir B ke sab, B ke kram me". Ye do baaton se milkar aata hai: `<=` tie A ko deta hai, aur har route aage se peeche chala jaata hai, kabhi kram nahi badalta.

### Aam galtiyan

- `<=` ki jagah `<`: tie route B jeetta hai.
- Bache hisse ki line bhoolna; ye sirf tab pass hota hai jab bacha hissa `tail` ke apne route par ho.
- Times ki jagah packet numbers compare karna.
- Jodne se pehle front hilana, jisse ek packet chhoot jaata hai.
- `nxt[dummy]` ki jagah `tail` ya purana `a` lautana.
- Khaali route na sambhalna: dummy aur loop ki shart ke saath kuch khaas nahi chahiye, par bina dummy ka code aksar yahan crash hota hai.

### Brute force ke saath testing

Sort wala brute force stress test ka accha saathi hai. Chhote routes lo jinke times sirf teen values se hon, taaki routes ke beech tie aam ho, aur aise tests rakho jahan A pehle khatam ho aur aise jahan B pehle khatam ho. Shuffled packet numbers use karo, taaki "numbers compare karna" aur "times compare karna" alag jawab dein. Aisa generator teeno galat raaste kuch hi runs me pakad leta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek packet jabki doosra route khaali (dono taraf), dono me ek-ek packet tie ke saath, A ke sab se pehle B ke sab, chaar barabar times, A par ek jaldi wala packet aur phir poora B bacha hua, baari-baari chalte routes, B pehle khatam to A bacha hua, aise ties jahan route A ke numbers bade hain, aur `5 · 10^4` packets ke full-size tests, ek route khaali wale ke saath.

### Interview follow-ups

- "`k` sorted routes merge karo." Unhe jodon me merge karo, tournament ki tarah, ya `k` fronts ko heap me rakho. Dono isi tarah relink karte hain.
- "Recursion se karo." `merge(a, b)`: agar ek khaali hai to doosra lautao; agar `tm[a] <= tm[b]`, to `nxt[a] = merge(nxt[a], b)` set karo aur `a` lautao; warna `b` ke liye wahi. Saaf hai, par depth `n` hai, kuch languages me `5 · 10^4` ke liye bahut gehri.
- "Merge karte hue time ke duplicates hatao." Jab chune hue front ka time `tail` jaisa ho, to us front ko bina jode aage badhao.
- "Ab time ke ghatte kram me merge karo." Comparison ko `tm[a] >= tm[b]` kar do, aur agar route A ko tie abhi bhi jeetna hai to `=` rakho. Aur kuch nahi badalta, jab tak dono routes usi tarah sorted aayein.

**Reflection: sorted chains merge karna do fronts compare karna aur arrows hilana hai, values copy karna nahi: `tail` ke peeche jodo, `tail` hilao, front hilao, aur ek aakhri link poora bacha hissa le aata hai.**
