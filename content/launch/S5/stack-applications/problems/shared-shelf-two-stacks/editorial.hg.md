## Samasya

**Do stacks `cap` slots ka ek array share karte hain: Aman ka baayen end se badhta hai, Bilal ka daayen end se. `put` ka jawab `OK` ya `FULL` do (full sirf tab jab har slot bhara ho) aur `take` ka jawab book number ya `EMPTY`.**

```text
Input      Output
4 10       OK
put A 1    OK
put B 9    OK
put A 2    OK
put B 8    FULL
put A 3    8
take B     OK
put A 3    3
take A     9
take B     EMPTY
take B
```

Chaar puts ke baad har slot bhara hai, to Aman ki 3 mana hoti hai. Bilal 8 wapas leta hai, beech ka ek slot phir khaali hai, aur ab Aman ki 3 aa jaati hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sab kuch tay karne wala sawaal hai: "kya shelf tab full hai jab ek insaan ne apna aadha use kar liya?" Jawab **nahi** hai: wo tabhi full hai jab saare `cap` slots me books hon, chahe kisi ki bhi.

Chalo statement ko uske **key hisson** me todte hain:

- `cap` slots ka **ek** array hai.
- Wo **do** stacks rakhta hai. Har insaan sirf **apni sabse nayi** book rakh ya le sakta hai.
- Aman ki books **baayen** end se shuru hoti hain; Bilal ki **daayen** end se. Dono dher beech ki taraf badhte hain.
- Shelf **full** hai jab dono dher milkar saare `cap` slots use karein.
- Bina books wale insaan se lena `EMPTY` deta hai, chahe doosre ke paas bahut books hon.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain jise hum bharenge:

```cpp
int a[100000];
int cap = 0, sa = 0, sb = 0;

bool putBook(int side, int x);   // side 0 = Aman, 1 = Bilal
int takeBook(int side);          // -1 when that side is empty
```

Har line abhi nahi pata. Par ye pata hai ki poori state `a`, `sa` aur `sb` hai.

### Input ke baare me sawaal

- Kya ek insaan poora shelf use kar sakta hai? **Haan.** Doosra sample theek yahi karta hai.
- Kya `cap` 1 ho sakta hai? **Haan.** Tab sirf ek book aati hai, kisi bhi side se.
- Kya koi insaan tab le sakta hai jab uske paas books nahi par doosre ke paas hain? **Haan**, aur jawab `EMPTY` hai.
- Kya book numbers dohra sakte hain? **Haan.**

### Output ke baare me sawaal

- Kya mana hua put kuch print karta hai? **Haan**, `FULL`.
- Kya har command theek ek line print karta hai? **Haan.**

### Do stacks ek array me kyun?

`cap / 2` size ke do alag arrays tab jagah barbaad karte jab ek ke paas bahut books hon aur doosre ke paas kam. `cap` size ke do alag arrays dugni memory lete. Ek array ko dono ends se share karna har slot use karta hai, aur kisi dher ko kabhi khisakna nahi padta. Ye pehle se tay memory ke liye ek classic trick hai, jaise chalte program ka stack aur heap, jo bhi ek doosre ki taraf badhte hain.

### Do counts hume kya batate hain?

Counts `sa` aur `sb` shelf ke baare me jo jaanna hai sab hain. Wo batate hain ki har insaan ke paas kitni books hain, har top kahan hai, har agli book kahan jaati hai, aur kitne slots khaali bache. Array khud sirf book numbers rakhta hai. Ye wahi bantwara hai jo array par ek stack me hota hai, jahan `sz` shape ke baare me sab batata hai aur array sirf values rakhta hai. Yahan bas do aise counts hain, har end se gine hue.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Hum shelf ko slots `a[0] … a[cap-1]` ki tarah banate hain, khaali slot ke liye `.` ke saath.

```text
cap 3: put A 1, put A 2, put A 3, put B 4   ->  OK OK OK FULL      shelf: 1 2 3
```

**Kyun ye example?** Aman akela poora shelf bhar deta hai. Jo plan har insaan ko aadha deta hai wo Aman ki doosri book par hi `FULL` keh deta.

```text
cap 4: put A 1, put B 2, put A 3, put B 4, put B 5   ->  OK OK OK OK FULL   shelf: 1 3 4 2
```

**Kyun ye example?** Dono dher beech me milte hain. Shelf theek tab full hai jab **koi** gap na bache; jo plan ek gap slot rakhta hai wo ek book pehle `FULL` kehta hai.

```text
cap 2: take B, put B 9, take A, take B, take B   ->  EMPTY OK EMPTY 9 EMPTY
```

**Kyun ye example?** Khaali sides par take. Aman ki side khaali hai jabki Bilal ke paas ek book hai.

```text
cap 1: put A 5, put B 6, take A, put B 6, take B   ->  OK FULL 5 OK 6
```

**Kyun ye example?** Sabse chhota shelf. Akela slot `a[0]` pehle Aman ka hai, phir Bilal ka. Bilal ke liye `sb = 0` par `a[cap - 1 - sb]` `a[0]` hai, wahi slot jo Aman ne use kiya. Ye jaanchta hai ki dono index formulas kinaaron par sahmat hain.

Haath se chalane ke liye hum pehla sample lenge: dono dher badhte hain, milte hain, ek ghatta hai, aur doosra khaali hua slot use karta hai.

Kuch observations:

- Aman ki books `a[0], a[1], …, a[sa-1]` hain. Uska top `a[sa-1]` hai, aur uski agli book `a[sa]` me jaati hai.
- Bilal ki books `a[cap-1], a[cap-2], …, a[cap-sb]` hain. Uska top `a[cap-sb]` hai, aur uski agli book `a[cap-1-sb]` me jaati hai.
- Khaali slots `a[sa] … a[cap-1-sb]` hain. Ye `cap - sa - sb` hain. To shelf theek tab full hai jab `sa + sb == cap`.

### Brute force

Do alag badhti lists rakho, har insaan ki ek, aur jab unki lambaiyon ka jod `cap` ho to `FULL` kaho:

```python
if len(books["A"]) + len(books["B"]) == cap:
    out.append("FULL")
else:
    books[who].append(x)
```

Ye sahi hai, aur isi se hum array version jaanchte hain. Par ye wo nahi banata jo task maangta hai: **ek fixed array** ke andar do stacks. Aisi language ya device me jahan memory ek fixed block hai, ye lists hoti hi nahi.

### Optimal

Array `a` aur do counts `sa`, `sb` rakho.

- Kisi bhi side ka **put**: agar `sa + sb == cap`, jawab `FULL`. Warna Aman ke liye `a[sa] = x` likho aur `sa++`; Bilal ke liye `a[cap - 1 - sb] = x` likho aur `sb++`.
- Aman ka **take**: agar `sa == 0`, jawab `EMPTY`; warna `sa--` aur `a[sa]` lautao.
- Bilal ka **take**: agar `sb == 0`, jawab `EMPTY`; warna `sb--` aur `a[cap - 1 - sb]` lautao.

```python
def put_book(side, x):
    global sa, sb
    if sa + sb == cap:
        return False
    if side == 0:
        a[sa] = x
        sa += 1
    else:
        a[cap - 1 - sb] = x
        sb += 1
    return True


def take_book(side):
    global sa, sb
    if (sa if side == 0 else sb) == 0:
        return -1
    if side == 0:
        sa -= 1
        return a[sa]
    sb -= 1
    return a[cap - 1 - sb]
```

Bilal ka code Aman ka code aaine me dekha hua hai: har index `i` `cap - 1 - i` ban jaata hai. Ise sahi karne ka sabse aasaan tareeka yahi hai: pehle Aman ki side likho, phir har index ko uske aaine wale se badlo.

#### Indices ka aaina, kadam dar kadam

Chalo Bilal ke formulas Aman ke formulas se dheere-dheere banate hain. Aman ki `k`-vi book (0 se ginti) `a[k]` me hai. Bilal ki `k`-vi book daayen end se `k` slots andar hai, jo `a[cap - 1 - k]` hai. Ab:

- Aman ki agli book number `sa` hai, to wo `a[sa]` me jaati hai. Bilal ki agli book number `sb` hai, to wo `a[cap - 1 - sb]` me jaati hai.
- Aman ka top book number `sa - 1` hai, `a[sa - 1]` me. Bilal ka top book number `sb - 1` hai, `a[cap - 1 - (sb - 1)] = a[cap - sb]` me.
- Take pehle count ghatata hai, aur tab count **hi** top book ka number hai. To Aman `sa--` ke baad `a[sa]` padhta hai, aur Bilal `sb--` ke baad `a[cap - 1 - sb]`.

Agar tum hamesha socho "Bilal ki book number `k` `cap - 1 - k` par hai", to inme se koi galat nahi ho sakta.

Chalo pehla sample haath se chalate hain. `cap = 4`.

```text
command    check            write / read          shelf (a[0..3])   sa sb   answer
put A 1    0 + 0 != 4       a[0] = 1              1 . . .           1  0    OK
put B 9    1 + 0 != 4       a[3] = 9              1 . . 9           1  1    OK
put A 2    1 + 1 != 4       a[1] = 2              1 2 . 9           2  1    OK
put B 8    2 + 1 != 4       a[2] = 8              1 2 8 9           2  2    OK
put A 3    2 + 2 == 4       refused               1 2 8 9           2  2    FULL
take B     sb = 2           sb = 1, read a[2]     1 2 . 9           2  1    8
put A 3    2 + 1 != 4       a[2] = 3              1 2 3 9           3  1    OK
take A     sa = 3           sa = 2, read a[2]     1 2 . 9           2  1    3
take B     sb = 1           sb = 0, read a[3]     1 2 . .           2  0    9
take B     sb = 0           nothing               1 2 . .           2  0    EMPTY
```

Slot `a[2]` dekho. Pehle usme Bilal ki 8 thi, phir Aman ki 3. Slot kisi ka nahi hai; counts tay karte hain ki abhi wo kiska hai. Isiliye ek insaan aadhe se bahut zyada use kar sakta hai.

Doosra sample, jahan Bilal akela shelf bharta hai, `cap = 3`:

```text
put B 5, 6, 7     a = 7 6 5, sb = 3       OK OK OK
put A 1           0 + 3 == 3              FULL
take A            sa = 0                  EMPTY
take B            sb = 2, read a[0] = 7   7
put A 4           a[0] = 4, sa = 1        OK
take B, take B    read a[1] = 6, a[2] = 5
take A            read a[0] = 4
```

Bilal ki sabse nayi book 7 `a[0]` me baithi hai, sabse baayen slot me, kyunki uska dher poore paar badh gaya. Phir Aman ki pehli book usi slot me jaati hai.

#### Agar dono stacks index 0 se shuru hote to?

Maan lo hum Bilal ki books ko usi array me baayen se, Aman ki books ke theek baad, rakhne ki koshish karein. Tab har baar jab Aman ek book jodta, Bilal ki saari books ko jagah banane ke liye ek slot daayen khisakna padta: ek put ke liye `O(sb)` kaam. Dono stacks ko **ulte** ends se shuru karna hi wo khisakna hatata hai. Har dher ka neeche ka sira tay hai, aur sirf uska top hilta hai.

#### Dono dher kabhi ek doosre par kyun nahi chadhte

Aman slots `0 … sa-1` use karta hai; Bilal `cap-sb … cap-1`. Ye tabhi chadhenge jab `sa - 1 ≥ cap - sb`, yaani `sa + sb > cap`. Put tabhi hota hai jab `sa + sb < cap`, aur wo jod ko theek 1 se badhata hai, to jod kabhi `cap` ke paar nahi jaata. Takes use sirf ghatate hain. To dher chhoo sakte hain, par kabhi ek doosre par nahi chadhte.

#### Brute force se milaana

Do lists wala brute force par bharosa aasaan hai, kyunki wo statement ko shabd dar shabd maanta hai. Dono ko kuch sau random chhote shelves par chalana, 1 se 6 tak ke sizes aur dono sides par bahut puts aur takes ke saath, minuton me lagbhag har index ki fisalan pakad leta hai. Agar fark aaye, to har command ke baad `sa`, `sb` aur array print karo; pehli line jahan array do lists se mel nahi khaata, galat index dikhati hai.

#### Wo pal jab dher milte hain

Pehle sample me `put B 8` ke baad shelf `1 2 8 9` hai: Aman ka top `a[1]` aur Bilal ka top `a[2]`, ek doosre ke theek bagal me. Unke beech koi khaali slot nahi, aur `sa + sb = 4 = cap`. Agla put mana hona chahiye, chahe koi bhi kare. Phir `take B` `a[2]` khaali karta hai, aur bilkul agla put, Aman ka, use use karta hai. Milne ki jagah ek slot daayen khisak gayi bina kisi book ke hile.

### Galat mod jo dekhne layak hain

**Fixed halves.** "Har insaan ko `cap / 2` slots do." Ye saadha aur surakshit hai, par `FULL` tab kehta hai jab aadha shelf khaali ho sakta hai. Doosre sample par Bilal ki doosri book hi mana ho jaati hai. **Seekh: share karne ka matlab hi ye hai ki seema hilti hai.**

**Dheron ke beech gap.** "Tops ko chhoona nahi chahiye, to unke beech ek khaali slot rakho": full jab `sa + sb == cap - 1`. Dher waise bhi kabhi nahi takraate, kyunki har ek sirf apne agle slot me likhta hai. Gap rakhna bas aakhri slot barbaad karta hai. **Seekh: full ki shart khaali slots ke formula `cap - sa - sb` se nikaalo, andaaze se nahi.**

**Bilal ka index ek se khiska hua.** `sb--` ke **baad** Bilal ka top `a[cap - sb]` padhna book se ek slot daayen ishaara karta hai. Uski side par ek book ho to wo `a[cap]` hai, array ke bahar: Java `ArrayIndexOutOfBoundsException` phenkta hai, aur C++ me ye undefined behaviour hai. **Seekh: aaine wale stack ke liye "daayen se book number `k` ka slot" ka index ek baar likho, `cap - 1 - k`, aur har jagah wahi use karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya full check `sa + sb == cap` hai, dono sides ke liye same? Haan.
- Kya Bilal `sb++` se **pehle** `a[cap - 1 - sb]` me likhta hai, aur `sb--` ke **baad** `a[cap - 1 - sb]` padhta hai? Haan.
- Kya har take khaali ke liye **apna** count check karta hai? Haan.
- Kya array me `cap` slots ki jagah hai, sirf `0` se `cap - 1` tak ke indices ke saath? Haan: Bilal jo sabse bada index use karta hai wo `cap - 1` hai, aur Aman ka sabse bada bhi `cap - 1`, jab wo akela shelf bharta hai.
- Kya hum har command ke liye ek line print karte hain, mana hue commands ke liye bhi? Haan.

Paancho references wahi do counts aur wahi index formulas use karte hain, to unhe line dar line milaya ja sakta hai. Sirf command padhna badalta hai: side letter `A` ya `B` hai, jise hum ek baar `0` ya `1` me badal dete hain, taaki dono functions ko letters ke baare me jaanna na pade.

C aur C++ me array global `int a[100000]` hai; Java me ye size `cap` ke saath banta hai. Python aur JavaScript me ye `cap` zeros ki list hai, taaki `a[cap - 1 - sb]` shuru se maujood ho.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do index formulas aur ek full ki shart dhoondhne me tha. Ek baar wo teen lines sahi hon, baaki sab array par ek stack jaisa hi hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: dono dher beech ki taraf badhte hain, shelf bharta hai, aur khaali hua beech ka slot maalik badalta hai.

[[visual:shared-shelf-dry-run]]

### Time complexity kya hai?

Har command ek check aur zyada se zyada ek array access karta hai: `O(1)`. Saare commands ke liye Time complexity `O(q)` hai.

### Space complexity kya hai?

`cap` slots ka ek array, `O(cap)`, chahe books kaise bhi bati hon.

### Dilchasp observations

- Khaali jagah hamesha beech me ek block hai, `a[sa] … a[cap-1-sb]`. Isi se full check ek comparison hai.
- Ek array me teen stacks bahut mushkil hain: beech wale stack ko padosiyon ke badhne par khisakna padega. Is trick ki natural seema do hai.
- Chalta program yahi idea use karta hai: call stack memory ke upar se neeche badhta hai aur heap neeche se upar.
- Book numbers ka isme koi hissa nahi ki books kahan jaati hain. Sirf counts ka hai.
- Ek hi slot ek pal Aman ka aur doosre pal Bilal ka ho sakta hai, aur array ko kabhi saaf nahi karna padta: dono dheron ke bahar ka slot bas ek purana, nazarandaaz number rakhta hai.

### Kisi bhi output par jaldi sanity check

Do baatein jawab ko nazar se jaanchne deti hain. `FULL` tabhi aa sakta hai jab `OK` puts ki ginti minus safal takes ki ginti `cap` ke barabar ho. Aur take ka jawab usi insaan ke us sabse haal ke put ka number hona chahiye jo abhi liya nahi gaya. Agar koi galat ho, to full ki shart aur Bilal ka index dekho.

### Aam galtiyan

- Fixed halves.
- Bilal ka dher `a[cap - 1]` ki jagah `a[cap]` se shuru karna, array ke ek slot bahar.
- Dheron ke beech gap slot.
- Bilal ka index ek se khiska hua.
- `EMPTY` ke liye galat insaan ka count check karna: tab Aman ko books hote hue bhi `EMPTY` milta hai, sirf isliye ki Bilal ke paas koi nahi.
- Full check `sa + sb > cap` lena, jo ek book zyada aane deta hai aur dono dher ek doosre ke upar likhne lagte hain.
- Mana hue put ke liye kuch print na karna, jo baad ke har jawab ko ek line khiska deta hai.

### Tests har galat idea ko kaise pakadte hain

- `lopsided` tests ek insaan ko poora shelf bharne dete hain: fixed halves turant fail hote hain, gap slot aakhri book par fail hota hai, aur Bilal ka ek se khiska index uski aakhri book par crash hota hai.
- `fill` tests shelf ko dono sides se theek `cap` tak bharte hain, phir ek aur koshish karte hain: sirf sahi full check pass hota hai.

### Hamare tests kaunse edge cases jaanchte hain

Baari-baari se dono ka use kiya `cap = 1`, khaali sides par take, ek insaan ka shelf bharna, dono dheron ka milna, beech ke slot ka maalik badalna, dohraaye book numbers, sabse bada book number, aur 3 se `10^5` slots tak ke shelves par `5 · 10^4` commands.

### Interview follow-ups

- "`FULL` kehne ki jagah badhao." Bade array me copy karo: Aman ka dher baayen rehta hai, Bilal ke dher ko naye daayen end par jaana padta hai.
- "Teen log shelf share karte hain." Mushkil: teesra stack beech me rakho aur dabne par use khisakao, ya haar maan kar alag arrays lo.
- "Har insaan zyada se zyada `L` books rakh sakta hai, aur shelf me `cap` slots hain." Saajhe full check se pehle har side ka doosra check jodo, `sa < L` ya `sb < L`.
- "Batao kitne slots khaali hain." Ye `cap - sa - sb` hai.
- "Aman ko apni top book bina liye dekhne do." `sa > 0` ho to `a[sa - 1]` lautao; Bilal ka `a[cap - sb]` hai.
- "Aman ke dher se ek book Bilal ke dher par le jao." Aman ka take aur phir Bilal ka put: jod `sa + sb` nahi badalta, to ye jagah ki kami se kabhi fail nahi hota.

**Reflection: ek array me do stacks isliye chalte hain kyunki har stack ko sirf apne end se matlab hai. Ek side likho, doosri ke liye indices ka aaina lo, aur full ki shart beech ke khaali slots ginne se apne aap nikal aati hai.**
