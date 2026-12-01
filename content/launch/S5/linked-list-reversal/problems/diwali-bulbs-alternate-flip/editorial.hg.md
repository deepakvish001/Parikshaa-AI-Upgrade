## Samasya

**Bulbs ki string plug wale sire `h` se ek chain hai (`next[i]` = `i` ke baad wala bulb, `0` = koi nahi). Ise plug wale sire se `k` ke groups me kaato, groups 1, 3, 5, … ko relink karke palto, groups 2, 4, 6, … ko waisa hi rakho, chhote aakhri group ko apni baari maanne do, aur naya kram print karo.**

```text
Input                 Output
2                     8 2 6 1 4 7 5 3
8 3 6                 1
4 8 5 7 0 2 3 1
1 1 1
0
```

Pehli string `6 2 8 1 4 7 3 5` hai `k = 3` ke saath. Group 1, `6 2 8`, palat kar `8 2 6` banta hai. Group 2, `1 4 7`, waisa hi rehta hai. Group 3, `3 5`, me sirf do bulbs hain, par ye palatne ki baari hai, to ye `5 3` ban jaata hai. Doosri string me ek bulb hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me pehle aakhri group ke baare me poochho: "Agar aakhri group chhota ho, to kya wo palat-ta hai?" Saadi k-group samasya me chhota group waisa hi rehta hai. Yahan wo **apni baari maanta hai**. Statement ka ek vaakya code ki ek line badalta hai, aur yahi wo line hai jo zyaadatar log pichhli hal ki hui samasya se copy kar lete hain.

Chalo statement ko uske **key hisson** me todte hain:

- String **links ki ek chain** hai: pehle `h`, phir `next` ke baad `next`.
- Groups **plug wale sire se** kaate jaate hain, har ek me `k` bulbs.
- Odd number wale groups **palat-te** hain; even number wale groups **waise hi rehte** hain.
- **Chhota aakhri group** palat-ta hai agar uska number odd hai aur waisa hi rehta hai agar even hai.
- Groups string me apni **jagah** rakhte hain.
- Hume **relink** karna hai, nayi list me copy nahi.
- **Plug wala bulb badalta hai** (jab tak `k = 1` na ho): purana `k`-va bulb pehle aata hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int flipAlternate(vector<int>& nxt, int head, int k) {
    // flip = true
    // for each group from the plug end:
    //     if flip: turn up to k arrows, fix both borders
    //     else:    walk over up to k bulbs
    //     flip = !flip
    // return the new plug-end bulb
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, plug wala bulb, `k`) aur bahar kya aata hai (naya plug wala bulb). Baaki har badlaav `nxt` ke andar hota hai.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab "palte" group me ek bulb hai, jo nahi badalta, to kuch nahi badalta.
- Kya `k` `n` ho sakta hai? **Haan.** Tab ek group hai, palatne ki baari, aur poori string palat-ti hai.
- Kya palatne ki baari par aakhri group chhota ho sakta hai? **Haan.** Tab wo palat-ta hai, kitna bhi chhota ho.
- Kya rakhne ki baari par wo chhota ho sakta hai? **Haan.** Tab wo waisa hi rehta hai.
- Kitna bada? **`10^4` strings tak, kul `10^5` bulbs, aur `k` `n` tak.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` bulb numbers**, plug wale sire se.
- Kya koi bulb chhoot sakta hai? **Nahi.** Har line me `n` numbers hain.
- Kya do jawab sahi ho sakte hain? **Nahi.** Naya kram poori tarah tay hai.

> **Note:** Upar ka har jawab ek test hai. Chhota aakhri group do alag tests deta hai, har baari par ek. Ek solution ek par sahi aur doosre par galat ho sakta hai.

### Kya store karein

Input ek **array pool** hai: bulb `i` node `i` hai, `nxt[i]` uska arrow hai, aur `0` `null` hai. Asli nodes ke saath har bulb ek `Node` hai jiska ek `next` pointer hai, aur steps wahi hain.

k-group samasya ki tarah, `nxt` ka slot `0` plug wale sire ke aage ek **dummy** ban jaata hai: `nxt[0] = head`. Tab pehle group ke paas bhi "usse pehle wala bulb" hota hai, aur aage ke liye koi special case nahi chahiye.

Hume ye naam chahiye:

- `group_prev`: current group se **pehle** wala aakhri bulb (shuru me dummy);
- `flip`: palatne ki baari par `true`, rakhne ki baari par `false`;
- `first`: palatne wale group ka pehla bulb, palatne se pehle;
- `prev`, `cur`, `after`: reversal loop ke teen pointers;
- `count`: current group ke kitne bulbs hum sambhal chuke.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
string 1 2 3 4 5 6, k = 1         ->  1 2 3 4 5 6
```

**Kyun ye example?** Ek bulb ka group palatna kuch nahi badalta, to poori string waisi hi rehti hai. Acche tareeke ko iske liye koi special case nahi chahiye.

```text
string 7 6 5 4 3 2 1, k = 2       ->  6 7 5 4 2 3 1
```

**Kyun ye example?** Jodon se pattern aasaani se dikhta hai: palto, rakho, palto, aur chhota aakhri group `1` group 4 hai, rakhne ki baari, to wo waisa hi rehta hai.

```text
string 6 2 8 1 4 7 3 5, k = 3     ->  8 2 6 1 4 7 5 3
```

**Kyun ye example?** Isme ek palat, ek rakh, aur **palatne ki baari par ek chhota group** hai: `3 5` ko `5 3` banna hai. Jo solution "chhota group waisa hi rehta hai" wala niyam copy karta hai wo theek yahin fail hota hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Palatne ki baari k-group samasya ke ek group jaisa hi kaam hai: `k` tak arrows ghumao aur do seemayein theek karo.
- Rakhne ki baari **koi** arrow nahi badalti. Hume bas `group_prev` ko group par chalana hai, taaki agla palat jaane ki usse pehle wala bulb kaun hai.
- Kyunki chhota group bhi palat-ta hai, hume palatne se pehle group ko **ginna nahi** padta. Hum tab tak palat-te hain jab tak `k` bulbs ho jaayein ya string khatam ho, jo pehle ho.
- Har bulb ek baar dekha jaata hai: ya to ghumaya jaata hai ya uske upar se chala jaata hai. Ye `O(n)` hai.

### Brute force

Group palatne ka ek seedha tareeka, agar teen pointers na soojhein, uske bulbs peeche se lena hai: group ka **aakhri** bulb dhoondho, use ho chuke hisse ke baad latkao, phir bache hue bulbs ka aakhri dhoondho, use agla latkao, aur aise hi. Singly linked chain par "aakhri dhoondho" ka matlab har baar group ke pehle bulb se ek walk hai.

```cpp
int tail = groupPrev;
int left = size;
int start = first;
while (left > 0) {
    int p = start;
    for (int step = 1; step < left; step++) p = nxt[p];
    nxt[tail] = p;
    tail = p;
    left--;
}
nxt[tail] = rest;
```

Ye sahi hai, aur `O(1)` memory leta hai. Par `s` size ka group `(s − 1) + (s − 2) + … + 0`, lagbhag `s^2 / 2` steps leta hai. Agar `k` lagbhag `n / 2 = 5 · 10^4` hai, to akela pehla group lagbhag `1.25 · 10^9` steps leta hai. Bahut dheema.

Hamara **checker** aur bhi saral hai: string ko ek list me utaaro, `k` items ke blocks `0, 2, 4, …` palto, blocks `1, 3, 5, …` rakho, aur print karo. Ye `O(n)` hai par koi link nahi badalta.

Ye raha complexity check. Kya isse behtar ho sakta hai?

- Palatne wale group ke har bulb ko naya arrow chahiye, aur rakhne wale group ke har bulb se kam se kam guzarna padta hai, kyunki hume dhoondhna hai ki agla palatne wala group kahan shuru hota hai. To `O(n)` sabse kam hai jiski ummeed kar sakte hain.
- Teen-pointer loop poora group ek pass me ghumata hai, `s` size ke group ke liye `O(s)`. Rakhne wale group par chalna bhi `O(s)` hai.

### Optimal

Hum `group_prev` aur flag `flip` ke saath group dar group chalte hain.

**Palatne ki baari.** `first = nxt[group_prev]` lo. `first` se reversal loop chalao, `prev = 0` ke saath, jab tak `cur != 0` aur `count < k`:

```python
first = nxt[group_prev]
prev = 0
cur = first
count = 0
while cur != 0 and count < k:
    after = nxt[cur]
    nxt[cur] = prev
    prev = cur
    cur = after
    count += 1
nxt[group_prev] = prev
nxt[first] = cur
group_prev = first
```

Loop ke baad `prev` group ka naya pehla bulb hai (uska purana aakhri), aur `cur` group ke **baad** ka pehla bulb (ya `0`). Do seemayein theek karni hain:

- aage ki seema: group se pehle wala bulb naye pehle tak le jaaye: `nxt[group_prev] = prev`;
- peeche ki seema: purana pehla bulb, ab group ka aakhri, pehle ghumav se `0` ki taraf point karta hai; use baaki tak le jaana hai: `nxt[first] = cur`.

Phir purana pehla bulb khatam hisse ka aakhri bulb hai: `group_prev = first`.

Loop ki shart `cur != 0 and count < k` dekho. Agar string group ke andar khatam hoti hai, to `cur` jaldi `0` ho jaata hai aur loop `k` se kam ghumavon ke baad rukta hai: chhota group palat jaata hai, jaisa niyam chahta hai, bina extra code ke.

**Rakhne ki baari.** Koi arrow nahi badalta. `group_prev` ko `k` tak bulbs aage chalao:

```python
count = 0
while nxt[group_prev] != 0 and count < k:
    group_prev = nxt[group_prev]
    count += 1
```

Ab `group_prev` rakhe gaye group ka aakhri bulb hai, jo theek agle group ka "pehle wala bulb" hai. Chhota rakha group bas walk ko jaldi khatam kar deta hai.

**Switch.** Har group ke baad `flip = not flip`. Poora loop tab tak chalta hai jab tak `nxt[group_prev] != 0`, yani jab tak khatam hisse ke baad koi bulb bacha ho.

```text
before:  [0] -> 6 -> 2 -> 8 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
        dummy  first      cur ends at 1
flip 1:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
                         gp
keep 2:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
                                        gp
flip 3:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 5 -> 3 -> 0
                                                  gp
```

Chalo sample 1 ki pehli string haath se chalate hain. `next[1..8] = 4 8 5 7 0 2 3 1`, `head = 6`, `k = 3`, to string `6 2 8 1 4 7 3 5` hai. Hum `nxt[0] = 6`, `group_prev = 0`, `flip = true` se shuru karte hain.

Group 1, palatne ki baari: `first = 6`, `prev = 0`, `cur = 6`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur  count
1      6    2                 nxt[6] = 0       6     2    1
2      2    8                 nxt[2] = 6       2     8    2
3      8    1                 nxt[8] = 2       8     1    3
joins: nxt[0] = 8 (front), nxt[6] = 1 (back); group_prev = 6
```

Group 2, rakhne ki baari: `group_prev` `6 → 1 → 4 → 7` chalta hai. Teen bulbs, koi arrow nahi badla. Ab `group_prev = 7`.

Group 3, palatne ki baari: `first = nxt[7] = 3`, `prev = 0`, `cur = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur  count
1      3    5                 nxt[3] = 0       3     5    1
2      5    0                 nxt[5] = 3       5     0    2
joins: nxt[7] = 5 (front), nxt[3] = 0 (back); group_prev = 3
```

Loop isliye ruka kyunki do ghumavon ke baad `cur` `0` ho gaya: chhota group palat gaya. Ab `flip` `false` hai, aur `nxt[3] = 0`, to bahar wala loop khatam hota hai.

Hum `nxt[0] = 8` lautate hain. Walk `8 → 2 → 6 → 1 → 4 → 7 → 5 → 3 → 0` hai, aur hum `8 2 6 1 4 7 5 3` print karte hain. Match karta hai. Doosri string, `k = 1` ke saath ek bulb, khud par palat-ti hai: ek ghumav `nxt[1] = 0` set karta hai, jod `nxt[0] = 1` aur `nxt[1] = 0` set karte hain, aur hum `1` print karte hain.

Ab sample 2 ki aakhri string, `7 6 5 4 3 2 1` `k = 2` ke saath: `7 6` ko `6 7` me palto (aur `7` ab `5` tak le jaata hai), `5 4` rakho (`group_prev` `4` tak chalta hai), `3 2` ko `2 3` me palto (aur `4` ab `2` tak le jaata hai, `3` `1` tak), aur chhota group `1` group 4 hai, rakhne ki baari: `group_prev` us par chalta hai aur loop khatam. Hum `6 7 5 4 2 3 1` print karte hain.

Ek aur haath ka run, doosri kism ke chhote group ke liye. Hamare tests se string `2 5 4 1 3` lo `k = 3` ke saath (`next[1..5] = 3 5 0 1 4`, `head = 2`). Group 1 palatne ki baari hai: teen ghumav `nxt[2] = 0`, `nxt[5] = 2`, `nxt[4] = 5` set karte hain, loop `count = 3` aur `cur = 1` ke saath rukta hai, aur jod `nxt[0] = 4` aur `nxt[2] = 1` set karte hain. Group 2, `1 3`, chhota hai aur rakhne ki baari par aata hai: `group_prev` `2` se `1` aur phir `3` tak chalta hai, aur rukta hai kyunki `nxt[3] = 0`. Koi arrow nahi badla. Hum `4 5 2 1 3` print karte hain. Jo do chhote groups humne dekhe, palatne ki baari par `3 5` aur rakhne ki baari par `1 3`, unhe unhi do loops ne sambhala, "chhota" ke liye bina kisi `if` ke.

> **Note:** Yahan `prev` `0` se shuru hota hai, aur peeche ki seema loop ke baad `nxt[first] = cur` se theek hoti hai. Saadi k-group samasya me humne `prev` ko group ke baad wale bulb se shuru kiya tha. Uske liye pehle ek ginti wali walk chahiye thi, wo bulb dhoondhne ke liye. Yahan hum ginte nahi, to wo bulb pehle se nahi jaan sakte; `cur` aakhir me bata deta hai. Dono tareeke sahi hain; har ek apne chhote group ke niyam me fit hota hai.

Ye hamesha sahi kyun hai? Har group se pehle ye vaakya sach hai: **dummy se `group_prev` tak ke bulbs theek ab tak ke groups hain, har ek apni baari ke hisaab se palta ya rakha hua aur kram me juda; `nxt[group_prev]` agle group ka pehla bulb hai, aur wahan se string bina chhui hai; `flip` us agle group ki baari batata hai.** Palatne ki baari agle `min(k, bulbs left)` bulbs (yani k ya jitne bache hon) leti hai, unke arrows ghumati hai (to wo ulte kram me hain), unhe `group_prev` ke baad latkati hai aur bina chhue baaki ko unke baad, phir `group_prev` ko group ke naye aakhri bulb par le jaati hai. Rakhne ki baari kuch nahi badalti aur `group_prev` ko utne hi bulbs par chalati hai. Dono me vaakya ek group aage sach rehta hai, aur flag uske saath badalta hai. Jab `group_prev` ke baad kuch nahi bachta, har group ho chuka hota hai.

Saadi k-group samasya se kaam ki tulna karo. Wahan har group `k` steps ki ginti wali walk **aur** `k` ghumav leta tha, to har bulb lagbhag do baar dekha jaata tha. Yahan palatne wala group sirf apne ghumav leta hai, aur rakhne wala sirf apni walk: har bulb lagbhag ek baar dekha jaata hai. Ginti wali walk "chhota group waisa hi rehta hai" niyam ki keemat thi; "chhota group apni baari maanta hai" niyam ke saath hum wo nahi chukaate. Statement ke ek chhote badlaav ne ek poora loop hata diya.

Agar `k` bada ho, maan lo `n / 2` se zyada, to? Tab zyada se zyada do groups hain: ek poora palatne wala group aur ek chhota rakhne wala group. Palatne wala loop `k` ghumav karta hai, rakhne wali walk bache `n − k` bulbs se guzarti hai, aur loop khatam. Agar `k > n` hota, jo hamara input kabhi nahi deta, to pehla group poori string hota aur chhota, aur loop ki shart `cur != 0` string ke ant par palat rok deti: poori string palti, jo "chhota group apni baari maanta hai" kehta hai. To code constraints ke bahar bhi surakshit hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: chhota palatne wala group chhod dena.** Agar tumne pehle "`k` ke groups me ulta karo" hal kiya hai, to uska code copy karna natural hai: `k` bulbs gino, aur kam bache hon to ruko. Yahan wo `3 5` ko waisa hi chhodta hai, aur pehla sample `8 2 6 1 4 7 3 5` print karta hai. Ye har wo test pass karta hai jahan chhota group rakhne ki baari par aata hai, ya jahan `n`, `k` ka multiple hai. **Seekh: jab koi samasya hal ki hui samasya jaisi lage, to uska edge wala niyam phir padho; dono samasyayein wahin alag hoti hain.**

**Galat raasta 2: rakhne ki baari par `k − 1` bulbs chalna.** Loop `while count < k - 1`, aksar ye sochne se ki "`group_prev` pehle se ek bulb par khada hai", ek bulb pehle ruk jaata hai. Tab rakhe group ka aakhri bulb agle palatne wale group ka pehla bulb ban jaata hai. `7 6 5 4 3 2 1` par `k = 2` ke saath rakhne wali walk sirf `5` se guzarti hai, to agla palat `4 3` leta hai aur line `6 7 5 3 4 2 1` ban jaati hai. **Seekh: `group_prev` group se pehle wale bulb par khada hai, uske pehle bulb par nahi; `k` ke group se guzarne ke liye `k` steps chahiye.**

**Galat raasta 3: peeche ka jod bhoolna.** `prev = 0` ke saath, palatne ke baad purana pehla bulb `0` ki taraf point karta hai. `nxt[first] = cur` ke bina pehle group ke baad sab gayab: pehla sample `8 2 6` print karta hai. **Seekh: jab `prev` `0` se shuru ho, to peeche ki seema hamesha alag line hai.**

**Galat raasta 4: flag galat jagah badalna.** Agar `flip = not flip` sirf `if flip:` branch ke andar hai, to rakhne ki baari use kabhi wapas nahi badalti, aur doosre group se har group rakha jaata hai. Agar wo dono branches me **aur** unke baad bhi hai, to wo do baar badalta hai aur kabhi nahi badalta. **Seekh: har group par ek switch, branch ke baad, ek jagah.**

**Galat raasta 5: baar baar walks se palatna.** Ye brute force hai: sahi aur saral, par har group par `O(k^2)`. `k` lagbhag `5 · 10^4` par ye arbon steps karta hai. **Seekh: singly linked chain ke ek hisse ko ulta karne ke liye arrows ek pass me ghumao; "aakhri wala" baar baar mat lao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[0]` head rakhta hai, `group_prev` `0` se shuru hota hai, aur `flip` `true` se? Haan.
- Palatne ki baari par, kya loop `cur == 0` **ya** `count == k` par rukta hai? Haan.
- Palatne wale loop ke baad, kya hum `nxt[group_prev] = prev`, phir `nxt[first] = cur`, phir `group_prev = first` set karte hain? Haan.
- Rakhne ki baari par, kya `group_prev` `k` baar (ya string khatam hone tak) chalta hai? Haan.
- Kya flag har group par theek ek baar badalta hai? Haan.
- Kya hum `nxt[0]` lautate hain? Haan.

C aur JavaScript versions rakhne wali walk ko `for` loop ki tarah likhte hain; walk wahi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har ghumaye arrow ke liye ek frame, har jode gaye palte group ke liye ek, aur rakhne ki baari par har guzre bulb ke liye ek.

[[visual:bulbs-dry-run]]

### Time complexity kya hai?

Har bulb ek baar sambhala jaata hai: palatne ki baari par use ek arrow ghumav milta hai, rakhne ki baari par `group_prev` usse ek baar guzarta hai. Har palatne wala group do jod jodta hai. Print string par ek baar chalta hai. To Time complexity har string ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`, `k` kuch bhi ho. Baar baar walk wala brute force `O(n · k)` tha.

### Space complexity kya hai?

Kuch variables (`group_prev`, `flip`, `first`, `prev`, `cur`, `after`, `count`): `O(1)` extra space. Dummy slot `0` use karta hai. List checker ko `O(n)` chahiye.

### Dilchasp observations

- `k = 1` par har palat ek arrow ghumata hai aur turant wapas jod deta hai, aur kuch nahi badalta; `k = n` par ek palatne ki baari hai aur wo poora reversal hai.
- Rakhe gaye groups me kabhi kuch nahi likha jaata. Sirf palte groups ki seemaon ke links badalte hain.
- Har **doosra** group ulta karna har group ulta karne se sasta hai: lagbhag aadhe bulbs apne arrows rakhte hain.
- Flag ki jagah group number le sakte hain: odd ho to palto. Flag bas us number ka aakhri bit hai.
- Agar niyam "groups 2, 4, 6, … palto" hota, to sirf `flip` ki pehli value badalti.
- String ka jawab sirf uske bulbs ki jagahon par nirbhar hai, unke numbers par nahi. To stress test kram me string `1 2 3 … n` use karke bhi har bug pakad sakta hai, par shuffled strings behtar hain: wo us code ko pakadti hain jo bulb ke number ko uski jagah se ulajh deta hai.
- Har palta group do baar juda jaata hai (aage aur peeche), aur har rakha group bilkul nahi. To likhe gaye links ki ginti lagbhag `n / 2` ghumav plus har palte group par do hai: bade `k` par `n` se kaafi kam.
- Asli nodes ke saath palatne ki baari `while (cur && count < k) { after = cur->next; cur->next = prev; prev = cur; cur = after; count++; } gp->next = prev; first->next = cur; gp = first;` padhti hai.

### Aam galtiyan

- Chhote palatne wale group ko bina palte chhodna (saadi k-group samasya ka niyam).
- Rakhne ki baari par `k − 1` bulbs chalna.
- `nxt[first] = cur` bhoolna, to string ka baaki kho jaata hai.
- `nxt[group_prev] = prev` bhoolna, to palte group ke bulbs chhoot jaate hain.
- Flag sirf ek branch me, ya do baar badalna.
- Palatne ke baad `group_prev` ko `first` (naya aakhri) ki jagah `prev` (naya pehla) par le jaana.
- Groups ko unki shuruaat se walks karke dobara banana, har group par `O(k^2)`.
- Sirf us `n` ke saath test karna jo `2k` ka multiple hai, jahan koi chhota group hi nahi, to chhote group ke dono niyam ek jaise dikhte hain.

### Brute force se milaan

List checker stress ka ekdum sahi saathi hai. 1 se 30 tak `n` wali shuffled strings banao, aur `k` aisa chuno ki har aakaar aaye: `n` `k` ka multiple, palatne ki baari par chhota aakhri group (kam se kam do bulbs ke saath, warna palat kuch nahi badalta), rakhne ki baari par chhota aakhri group, `k = 1`, `k = n`. Chhote-palat wala bug sirf doosre aakaar me dikhta hai, aur ek kam wali rakhne ki walk ko kam se kam ek rakhne ki baari ke baad ek palatne ki baari chahiye, to `n ≥ 2k + 1`. Speed ke liye `k` lagbhag `n / 2` wali `10^5` bulbs ki ek string baar baar walk wale solution ko rok deti hai.

Jab stress test fail ho, to debug karne se pehle input ko haath se chhota karo. Yahan lagbhag har bug zyada se zyada `2k + 2` bulbs ki string par dikhta hai, aur `k = 2` ke saath wo chhe bulbs hain: banane layak chhota. String ko boxes aur arrows ki tarah banao, har box ke neeche group number likho, aur nishaan lagao ki kaun se groups palat-te hain. Phir apna code ek ek group chalao aur har group ke baad arrows ko apni drawing se milao. Jis pehle group par wo alag hon wo bug ki taraf ishaara karta hai: galat aage ki seema, galat peeche ki seema, ya `group_prev` jo galat bulb par ruka.

### Hamare tests kaun se edge cases check karte hain

Ek bulb; do bulbs `k = 1` aur `k = 2` ke saath; `k = n`; `k = n − 1`; do ka palat aur ek rakha bulb; ek bulb ka chhota palat; palat par khatam hote teen poore groups; palatne ki baari par do ka chhota group aur rakhne ki baari par ek; wahi string `k = 1, 2, 3` ke saath; `10^4` chhoti strings; aur `10^5` bulbs ki strings `k = 1`, `k = n`, `k` lagbhag `n / 2`, aur random `k` ke saath.

### Interview follow-ups

- "Uski jagah groups 2, 4, 6 palto." `flip = false` se shuru karo.
- "`k` ka har group palto, par beech me `m` ke groups rakho." Palatne ki baari par `k` aur rakhne ki baari par `m` use karo; code do sizes ke saath wahi hai.
- "Group sizes badhte hain: 1, 2, 3, …, aur har group palat-ta hai." Ek size counter rakho aur `k` ki jagah use karo; seemayein usi tarah theek hoti hain.
- "Recursively karo." Pehla group palto, agla chhodo, aur baaki par function bulao; nateeje ko rakhe group ke baad latkao. Depth lagbhag `n / (2k)` hai, jo bade `k` ke liye theek hai par kuch languages me `k = 1` aur `10^5` bulbs ke liye bahut gehri.

**Seekh: alternate groups ulte karna switch ke saath k-group loop hai; ise sahi banata hai edge niyam padhna (chhota group apni baari maanta hai), loop ki shart ko use sambhalne dena, aur har palte group ki dono seemayein theek karna.**
