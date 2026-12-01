## Samasya

**Message ko key by key type karo. Letter ya `_` aakhir me jaata hai, `<` aakhri character mitata hai, aur `^` aakhir ke spaces aur phir aakhri word mitata hai. Aakhri message print karo, ya `EMPTY`.**

```text
Input                         Output
3                             aaj_canteen_chalo
aaj_mess__^canteen_chaloo<    EMPTY
ok^^                          b
_<<^b
```

Pehle SMS me `^` `__` aur phir `mess` le jaata hai, to `aaj_` bachta hai; `canteen_chaloo` type hota hai, aur `<` aakhri `o` le jaata hai. Doosre me `ok` pehle `^` se mit jaata hai, aur doosre `^` ko khaali message milta hai. Teesre me space mitta hai, do aur keys ko mitane ko kuch nahi milta, aur `b` type hota hai.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me do signals hain.

Pehla signal ye hai ki **har key message ke aakhir par kaam karti hai**: type karna aakhir me jodta hai, aur dono mitane wali keys aakhir se hatati hain. Jo character sabse baad me aaya, wahi sabse pehle jaata hai. Ye last in, first out hai: characters ka ek **stack**.

Doosra signal hai **"ek `^` bahut kuch mita sakta hai, par poori call `O(len(keys))` honi chahiye"**. `^` ek loop chalata hai jo kai characters pop karta hai. Ye mehenga lagta hai, par har character push hone ke baad sirf ek baar pop ho sakta hai. Ye lesson wali **amortized** ginti hai: poori string par pushes aur pops jodo, sabse buri ek key nahi.

> **Note:** Jab statement har tarah ke delete ke liye "aakhri ... mitao" kehta hai, to tumhe data ke beech ko kabhi chhoona nahi padta. Ek stack, ya ek string jo sirf aakhir par badalti hai, bas itna chahiye.

Statement ko uske **mukhya hisson** me todte hain:

- Letter ya `_` aakhir me **push** hota hai.
- `<` **ek** character **pop** karta hai, letter ho ya space. Khaali message par: **kuch nahi**.
- `^` pehle **aakhir ke saare spaces** pop karta hai, phir **aakhir ke saare letters**, aur **ek space par rukta hai**, jo rehta hai. Khaali message par: kuch nahi.
- Output me spaces `_` hi rehte hain, aur khaali message `EMPTY` print karta hai.

Kisi logic se pehle, function ka dhaancha likhte hain:

```cpp
string typeMessage(keys) {
    // msg: a stack of characters
    // for each key:
    //     '<'  -> pop one, if any
    //     '^'  -> pop spaces at the end, then letters at the end
    //     else -> push the key
    // return msg
}
```

### Input ke baare me sawaal

- Kya key string `<` ya `^` se shuru ho sakti hai? **Haan.** Khaali message par wo kuch nahi karte.
- Kya lagaatar kai spaces ho sakte hain? **Haan.** `^` aakhir ke un sab ko mitata hai.
- Kya message spaces se shuru ho sakta hai? **Haan.** Jo `^` un tak pahunche wo sirf shuruaat par rukta hai.
- Ek key string kitni lambi hai? **800000 tak** keys, aur saari strings milkar zyada se zyada 800000 keys.
- Kitne SMS? **10000 tak.**

### Output ke baare me sawaal

- Har SMS ki ek line? **Haan.**
- Agar message khaali ho? **`EMPTY`** print karo, khaali line nahi.
- Kya message space par khatam ho sakta hai? **Haan**, jaise `^` ke baad. Use `_` print karo.

> **Note:** "Pichhla space rehta hai" wo detail hai jo zyaadatar log galat karte hain. `kal_milte_hain^` ke baad message `kal_milte_` hai, `milte` ke baad wale space ke saath. Asli Ctrl+W bhi aise hi kaam karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
aaj_mess__^canteen_chaloo<   ->  aaj_canteen_chalo
ok^^                         ->  EMPTY
_<<^b                        ->  b
```

**Kyun ye example?** Ye pehla sample hai. Pehle SMS me do spaces ke theek baad ek `^` hai, to word se pehle spaces jaane chahiye. Doosre me khaali message par ek `^` hai. Teesre me khaali message par `<` aur `^` hain, aur phir ek letter jo jagah 0 par jaana chahiye, kisi tooti jagah par nahi.

```text
kal_milte_hain^   ->  kal_milte_
__a__^            ->  __
abc<<<<^_x        ->  _x
```

**Kyun ye example?** Ye doosra sample hai. Pehla SMS dikhata hai ki mite word se **pehle** wala space rehta hai. Doosra dikhata hai ki `^` `a` ke baad ke spaces, phir `a` mitata hai, aur uske aage ke do spaces par rukta hai. Teesre me letters se zyada backspaces hain, phir khaali message par `^`.

```text
a_b_c^^^^   ->  EMPTY
```

**Kyun ye example?** Har `^` ek word mitata hai. Pehla `c` le jaata hai aur `a_b_` chhodta hai. Doosra space aur `b` mitata hai, `a_` chhod kar. Teesra space aur `a` mitata hai. Chauthe ko kuch nahi milta. Ye check karta hai ki `^` letters dhoondhne se pehle aakhir ka space sambhaalta hai.

Kuch observations:

- Koi bhi key **aakhri** character ke alawa kuch nahi dekhti. To message ek stack hai, aur har key kuch pushes ya pops hai.
- `^` lagaatar do `while` loops hai: jab tak top space hai pop karo, phir jab tak top letter hai pop karo. Doosra loop space par bina use pop kiye rukta hai.
- Keys ke kisi bhi prefix ke baad ka message unhi keys se tay hai. Hume kabhi aage dekhne ki zaroorat nahi.

### Brute force

Seedha idea: message ko ek saadi string rakho aur har key par use dobara banao.

```python
if ch == "<":
    s = s[:-1]
elif ch == "^":
    s = s.rstrip("_")
    cut = s.rfind("_")
    s = s[:cut + 1]
else:
    s = s + ch
```

Ye sahi hai, aur achha judge hai. `rstrip` aakhir ke spaces mitata hai, aur `rfind` aakhri space dhoondhta hai, jo rakha jaata hai. Par har `s[:-1]`, `s[:cut + 1]` aur `s + ch` ek **nayi string** banata hai, poore message tak copy karke. 800000 keys ki string par ye lagbhag `800000² / 2` tak, yaani lagbhag `3 · 10^11` character copies hain. Bahut dheema.

### Optimal

Message ko characters ka ek **stack** rakhte hain: Python me list, C++ me `push_back` aur `pop_back` ke saath ek `string`, Java aur C me `size` counter ke saath ek `char` array.

- Letter ya `_`: push karo.
- `<`: agar stack khaali nahi, to pop.
- `^`: jab tak top `_` hai, pop. Phir jab tak stack khaali nahi aur top `_` nahi, pop.

```python
for ch in keys:
    if ch == "<":
        if msg:
            msg.pop()
    elif ch == "^":
        while msg and msg[-1] == "_":
            msg.pop()
        while msg and msg[-1] != "_":
            msg.pop()
    else:
        msg.append(ch)
```

Ye tez kyun hai? Pushes aur pops gino. Har key zyada se zyada ek character push karti hai. Har pop ek pehle push hua character hatata hai, aur hata hua character hamesha ke liye gaya. To poori string par pops ki kul ginti zyada se zyada pushes ki ginti hai, jo zyada se zyada `len(keys)` hai. Do `while` loops ek `^` par lambe chal sakte hain, par poori call me kul milakar zyada se zyada `len(keys)` baar chalte hain. Time `O(len(keys))` hai.

Ye sahi kyun hai? Har key wahi karti hai jo statement kehta hai, message ke aakhir par, aur stack ka top message ka aakhir hai. Dhyaan sirf `^` ke andar ke kram me hai: pehle spaces, phir letters, aur `msg[-1]` padhne se pehle `msg and ...` checks.

Ab pehle sample ka pehla SMS, `aaj_mess__^canteen_chaloo<`, haath se chalate hain. Kaam ki keys ke baad stack ko string ki tarah dikhate hain:

```text
keys so far          stack (message)        note
aaj_mess__           aaj_mess__             10 pushes
^ (spaces)           aaj_mess               popped 2 spaces
^ (letters)          aaj_                   popped s, s, e, m; stopped at _
canteen_chaloo       aaj_canteen_chaloo     14 pushes
<                    aaj_canteen_chalo      popped o
```

24 pushes aur 7 pops hue: 26 keys ke liye 31 stack steps. Jawab `aaj_canteen_chalo` hai.

Aur doosre sample ka doosra SMS, `__a__^`:

```text
keys so far   stack   note
__a__         __a__   5 pushes
^ (spaces)    __a     popped 2 spaces
^ (letters)   __      popped a; stopped at _
```

Jawab `__` hai. `a` ke aage ke do spaces rehte hain, kyunki doosra loop pehle mile space par ruk jaata hai.

Aakhir me pehle sample ka teesra SMS, `_<<^b`, jahan zyaadatar keys ko khaali message milta hai:

```text
key   stack   note
_     _       push
<             popped the space
<             empty: nothing happens
^             empty: both loops stop at once
b     b       push at position 0
```

Jawab `b` hai. Yahi chhota SMS bina empty check wale backspace ko todta hai.

Do aur plan dimaag me aate hain, aur dono badtar hain. Pehla hai **keys ko right se padhna**, ginte hue ki mitane wali keys kitne characters hatayengi, jaise kuch log "backspace" puzzles hal karte hain. Sirf `<` ke liye ye chalta hai: pending deletes ka counter rakho aur utne characters chhod do. Par `^` "pichhle space tak" mitata hai, aur right se tum tab tak nahi jaan sakte ki wo space kahan hoga jab tak ye na pata ho ki kaun se characters bachte hain. Niyam us pal ke message par nirbhar hai, isliye left se right wala stack hi sahi baithta hai.

Doosra plan hai message ko **words ki list** rakhna aur `^` par aakhri word mitana. `^` ke liye ye saaf hai, par `<` ek word ko beech se kaat sakta hai ya ek space mita kar do words ko **jod** sakta hai, aur hisaab jaldi uljha jaata hai. Characters ka ek stack har key ko unhi do operations, push aur pop, se sambhaalta hai.

> **Note:** Jab pakka na ho ki kaunsa auzaar baithta hai, to poocho ki har operation kya chhoota hai. Yahan har key sirf message ka aakhir chhooti hai. Wahi ek baat stack chun leti hai.

> **Note:** C++ me khaali string par `msg.back()` undefined hai. Hamesha `!msg.empty() && msg.back() == '_'` likho, empty check pehle. Java me yahi kram `msg[size - 1]` ko index `-1` se bachata hai.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: `^` me space wala loop nahi.** Koi sirf "jab tak top letter hai pop karo" likhta hai. `mess__` ke baad top ek space hai, to loop turant ruk jaata hai aur `^` kuch nahi mitata. Pehla sample `aaj_mess__canteen_chalo` print karta hai. **Seekh: niyam ka har step padho. "Pehle spaces, phir letters" do loops hain, isi kram me.**

**Galat mod 2: word ke aage ka space bhi chala jaata hai.** Koi letters ke baad ek aur character pop karta hai, space ko "saaf" karne ke liye. Tab `kal_milte_hain^` `kal_milte_` ki jagah `kal_milte` deta hai. **Seekh: statement kehta hai ki pichhla space rehta hai. Ek aise word ke theek baad `^` test karo jiske aage space ho.**

**Galat mod 3: khaali message par backspace.** Koi `size > 0` check kiye bina `size--` likhta hai. Pehle sample ke teesre SMS me `_<<` size ko `-1` bana deta hai, aur agla letter index `-1` par likha jaata hai. Java `ArrayIndexOutOfBoundsException` phenkta hai; C aur C++ array ke bahar likhte hain aur crash ho sakte hain ya kachra print kar sakte hain. **Seekh: har pop ko ek empty check chahiye, lesson ka doosra niyam.**

**Galat mod 4: khaali message ke liye khaali line.** Koi message jaisa hai waisa print karta hai. Jab kuch nahi bachta, line khaali hoti hai, par statement `EMPTY` maangta hai. **Seekh: khaali case ke output niyam padho, aur ek aisi key string test karo jo sab mita de.**

**Galat mod 5: string dobara banana.** Koi har backspace ke liye `s = s[:-1]` ya `s.substr(0, s.size() - 1)` use karta hai. Har ek poora message copy karta hai, to lamba SMS quadratic time leta hai. **Seekh: jab har badlaav aakhir par ho, to aakhir ko wahin badlo: `pop()` aur `pop_back()` `O(1)` hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har letter aur `_` push hota hai? Haan.
- Kya `<` pop se pehle empty check karta hai? Haan.
- Kya `^` pehle spaces, phir letters pop karta hai, aur space par bina use pop kiye rukta hai? Haan.
- Kya dono loops top padhne se pehle empty check se surakshit hain? Haan.
- Kya khaali message `EMPTY` print karta hai? Haan, `main` me.
- Kya loop ke andar kuch copy hota hai? Nahi. Output string hum ek hi baar, aakhir me, banate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Frames har `<` ke baad, har `^` ke baad, aur har SMS ke aakhir me rukte hain. Dekho kaise ek `^` message ko bahut chhota kar deta hai, aur kaise khaali message par `<` aur `^` kuch nahi badalte.

[[visual:hostel-sms-dry-run]]

### Time complexity kya hai?

Har key zyada se zyada ek character push karti hai, aur har pop pehle push hua ek character hatata hai. To saare pops milkar zyada se zyada keys ki ginti hain. Time complexity har SMS ke liye `O(len(keys))` hai, aur poore input ke liye `O(total length)`. Brute force worst case me `O(len(keys)²)` hai.

### Space complexity kya hai?

Stack me zyada se zyada `len(keys)` characters hote hain: `O(len(keys))`.

### Dilchasp observations

- Stack ko kabhi "aakhir par badalne wali string" se zyada kuch hone ki zaroorat nahi. C++ me `string` khud stack hai. Ye aam hai: jab saare badlaav ek sire par hon, to saada array hi stack hai.
- `^` do baar "pop while" hai. Ye monotonic stack ke loop, `while (top is worse) pop`, jaisa hi aakaar hai, aur wahi amortized ginti saabit karti hai ki ye sasta hai.
- Jawab sirf ek SMS ki keys par nirbhar hai, to har SMS ko ek-ek karke naye stack ke saath sambhaala ja sakta hai.
- Agar `^` word ke aage ka space bhi mitata, to do loops teen ban jaate. Niyam ke chhote badlaav loops badalte hain, auzaar nahi.
- Sirf mitane wali keys wali key string hamesha `EMPTY` par khatam hoti hai. Bina mitane wali keys ki key string khud ko print karti hai.
- Aakhri message hamesha type kiye characters ka ek **subsequence** hai, usi kram me: deletes sirf characters hatate hain, kabhi kisi ko hilaate nahi. Isse haath ke run ka ek jaldi check milta hai: jo bhi character tum print karo, wo keys me kram se aana chahiye.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 30 tak lambi key strings jinme bahut saare `_`, `<` aur `^` hon, taaki khaali message par deletes aur spaces ki series aam hon. Aise cases jodo jahan message spaces se shuru ho, jahan `^` spaces ke theek baad aaye, aur jahan sab mit jaaye. Speed ke liye 800000 keys ka ek SMS banao lambe words aur kuch `^` ke saath. Agar tumhara program usme tez hai par 10000 chhote SMS par dheema, to aisa kaam dhoondho jo tum har SMS par dohraate ho, jaise har baar ek bada array saaf karna.

### Aam galtiyan

- Aakhir ke spaces wale loop ke bina `^`.
- Aisa `^` jo word ke aage ka space bhi mitata hai.
- Khaali message par pop karna ya size ghatana.
- Empty check se pehle `msg.back()` ya `msg[size - 1]` padhna.
- `EMPTY` ki jagah khaali line print karna.
- Har key par poora message copy karna.

### Hamare tests kaun se edge cases check karte hain

`<` ya `^` se shuru hone wali keys; characters se zyada backspaces; spaces ki series ke theek baad `^`; aage space wale word par `^`; spaces se shuru hone wale messages; space par khatam hone wale messages; khaali khatam hone wale messages; bina kisi mitane wali key ki strings; aur 800000 keys ka ek SMS jisme hazaaron letters ke words hain.

### Interview follow-ups

- "Ek key jodo jo aakhri delete ko undo kare." Har mite character ko ek doosre stack par push karo, ek marker ke saath ki har delete kahan shuru hua, aur undo par unhe wapas push karo.
- "Cursor left aur right ja sakta hai." Tab badlaav beech me hote hain, aur ek stack kaafi nahi. Do stacks rakho, ek cursor ke left ke text ke liye aur ek right ke text ke liye, taaki har key ab bhi ek stack ke aakhir par kaam kare.
- "Words `_`, `,` aur `.` me se kisi se bhi alag hote hain." Dono loops ka test "space hai" se "separator hai" kar do. Aur kuch nahi badalta.
- "Har key ke baad message print karo, sirf aakhir me nahi." Stack hi message hai, to har baar use print karo; par printing har key par `O(length)` hai, to pehle tay karo ki messages kitne lambe ho sakte hain, ya sirf uski lambai print karo.
- "Ravi ke phone me ek key pehla word bhi mitati hai." Wo doosre sire par kaam karti hai, to message ek deque ban jaata hai: letters ab bhi peeche jaate hain, aur nayi key aage se pop karti hai.
- "Batao ki har `^` ne kitne characters mitaaye." Dono loops me pops gino aur ginti print karo. Un sab ginti ka total ab bhi zyada se zyada keys ki ginti hai.

**Seekh: jab kahani me har key ek sequence ke aakhir par kaam kare, to wo sequence ek stack hai. "Ek saath bahut saare" mitane wali key pops ka ek `while` loop hai, aur kyunki har character ek baar push aur zyada se zyada ek baar pop hota hai, poora input sirf apni lambai jitna kharch karta hai.**
