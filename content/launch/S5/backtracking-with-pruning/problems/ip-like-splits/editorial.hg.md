## Samasya

**Ticket code 0 se 255 tak ke chaar numbers hain, bina leading zeros ke, dots ke saath likhe. Dots kho gaye hain. Zyada se zyada 16 digits ki har digit string ke liye, har wo code print karo jo wo ho sakti thi, numbers ki lambaiyon ke kram me baayen se daayen (chhoti pehle), aur phir ginti. Length prune ke saath backtracking `place(part, pos, ...)` aur `findCodes(s)` likho.**

```text
Input     Output
1         1.0.20.3
10203     10.2.0.3
          2
```

`1.0.20.3` aur `10.2.0.3` hi tareeke hain. `1.02.0.3` me number `02` hai, jo allowed nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me tareeka chunne se pehle limits par hisaab lagao. Yahan code me 1 se 3 digits ke 4 numbers hain, to lambaiyan chunne ke zyada se zyada `3^4 = 81` tareeke hain. Jo search sirf lambaiyon par chale wo bahut chhoti hai. Khatra us tareeke me hai jo kisi badi cheez par chale, jaise string kaatne ka har tareeka.

Chalo statement ko uske **key hisson** me todte hain:

- Code me **theek 4** numbers hain.
- Har digit use hota hai, **kram me**.
- Har number **0 se 255 tak** hai.
- **Leading zeros nahi**: `0` theek hai, `00`, `01`, `007` nahi.
- Hum **saare** codes print karte hain, **tukdon ki lambai** ke kram me, chhoti pehle, baayen se.
- Phir **ginti**; agar koi code nahi, to sirf **`0`**.

Koi logic likhne se pehle, chalo un do functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void place(int part, int pos, const string& s, vector<string>& cur, vector<string>& found) {
    // base case: part == 4, a code only if pos == n
    // prune: the digits left must fit the numbers left
    // try the lengths 1, 2, 3 for the next number: choose, explore, unchoose
}

vector<string> findCodes(const string& s) {
    // start with no numbers at position 0
}
```

Har line abhi nahi pata. Par state saaf hai: kitne numbers rakhe gaye (`part`), agla kahan shuru hota hai (`pos`), aur khud numbers (`cur`).

### Input ke baare me sawaal

- `s` kitni lambi hai? **1 se 16 digits.**
- Kya string kisi bhi code ke liye bahut chhoti ya bahut lambi ho sakti hai? **Haan.** 4 se kam ya 12 se zyada digits koi code nahi dete.
- Kya `s` me kahin bhi zeros ho sakte hain? **Haan**, shuru me bhi.
- Kitni strings? **1000 tak.**

### Output ke baare me sawaal

- Ek string ke kitne codes ho sakte hain? **Zyada se zyada 19**, 8 digits ke liye. Jaise `11111111` ke 19 codes hain.
- Kya kram poori tarah tay hai? **Haan.** Ek hi string ke do alag codes ki lambaiyon ki lists alag hoti hain, to "lambaiyan baayen se milao" me kabhi barabari nahi hoti.
- Agar koi nahi hai to? **`0` print karo.**

### Search ke baare me sawaal

- Ek step kya chunta hai? **Agle number ki lambai: 1, 2 ya 3.**
- Search kitni gehri hai? **4 levels**, har number ka ek, saath me base case: 5 frames.
- Zyada se zyada kitni leaves? **`3^4 = 81`**, aur kul 121 calls.
- Kya hum base case se pehle branch rok sakte hain? **Haan**: jab bache digits bache numbers me fit na ho sakein, aur jab tukda sahi number na ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 10203   ->  1.0.20.3, 10.2.0.3   (count 2)
```

**Kyun ye example?** Ye pehla sample hai. Isme do zeros hain, aur wahi sab tay karte hain: `0` sirf akela number ho sakta hai, to `0` se shuru hone wala har ek digit se lamba tukda bahar hai.

```text
s = 2560    ->  2.5.6.0   (count 1)
```

**Kyun ye example?** `256` limit se theek upar hai, aur `25.6.0` ya `2.56.0` me sirf 3 numbers hain. To akela code single digits use karta hai. Isi jaisi strings, 2, 5 aur 6 se bhari, wo jagah hain jahan ek se khiski limit pakdi jaati hai.

```text
s = 1111111111111   (13 digits)  ->  0
```

**Kyun ye example?** Zyada se zyada 3 digits ke chaar numbers me zyada se zyada 12 digits aate hain. Hum ek bhi tukda try kiye bina `0` keh sakte hain. Jo program ye nahi jaanta wo phir bhi kai cuts try karke sab phenk deta hai.

```text
s = 1202557  ->  1.20.25.57, 1.20.255.7, 1.202.5.57, 1.202.55.7, 12.0.25.57,
                 12.0.255.7, 120.2.5.57, 120.2.55.7, 120.25.5.7   (count 9)
```

**Kyun ye example?** Ye statement wala ticket hai, aur ye lambi list par kram dikhata hai. Pehle numbers ki lambaiyan 1, 1, 1, 1, 2, 2, 3, 3, 3 chalti hain, aur har group ke andar doosri lambaiyan badhti hain, aur aise hi. Dekho ki `12.0.25.57` hai par `1.2.0.2557` nahi: aakhri number 4 digits ka hota.

Haath se chalane ke liye hum pehla sample lenge: isme ek leading-zero cut, ek bahut bada tukda, aur dono tarah ke length prune hain.

Kuch observations:

- Code apne chaar numbers ki **lambaiyon** se tay hota hai: unhe jaan lo, to pata hai dots kahan jaate hain.
- To search ki zyada se zyada `3 · 3 · 3 · 3 = 81` leaves hain, aur `1 + 3 + 9 + 27 + 81 = 121` calls, string chahe jo ho.
- Agar har number ke liye lambaiyan **1, 2, 3 isi kram me** try karein, to codes theek usi kram me nikalte hain jo statement maangta hai.

### Brute force

Ek pehla idea jo pichhli samasyaon se aaya learner aksar likhta hai: string kaatne ka har tareeka try karo. `n - 1` gaps me se har ek kata ya nahi, to `2^(n-1)` cuttings hain. Theek 4 tukdon wali rakho, tukde check karo, aur sort karo.

```python
for mask in range(1 << (n - 1)):
    pieces = cut_at(s, mask)
    if len(pieces) == 4 and all(ok(p) for p in pieces):
        good.append(pieces)
good.sort(key=lambda p: [len(x) for x in p])
```

Ye sahi hai. Par ye 1, 2, 3, ..., 16 tukdon wali cuttings dekhta hai sirf un sabko phenkne ke liye jinme 4 nahi. 16 digits ke liye `2^15 = 32768` cuttings hain, aur unme se **koi** kaam nahi kar sakti, kyunki 16 digits bahut zyada hain. 13 se 16 digits ki 1000 strings wale hamare test par ye lagbhag 1.5 · 10^7 cuttings banata hai aur Python me lagbhag 18 seconds chalta hai.

Hamara `brute.py` ek chhota brute force hai: pehle teen numbers ki lambaiyon par teen nested loops, chautha number baaki hissa hai, aur chaaron ant me check hote hain. Ye sahi aur tez hai, par na prune karta hai na recursion use karta hai.

### Optimal

**Step 1: gap nahi, lambai chuno.** Code 4 numbers hai, aur har number ke 1, 2 ya 3 digits hain. To har step par seedhi choice hai "agla number kitna lamba hai?". State `(part, pos)` hai: `part` numbers rakhe gaye, aur agla `pos` se shuru hota hai.

- **Base case:** `part == 4`. Agar `pos == n`, to har digit use hua aur `cur` ek code hai. Agar nahi, to digits bach gaye, aur ye code nahi.
- **Choices:** lambaiyan `size = 1, 2, 3`. Tukda `s[pos .. pos + size - 1]` hai.
- **Choose, explore, unchoose:** tukda `cur` me jodo, `place(part + 1, pos + size)` bulao, use pop karo.

**Step 2: har tukde ko katte hi check karo.** Do rules, aur dono `break` use kar sakte hain, sirf `continue` nahi:

- Agar `size > 1` aur tukda `0` se shuru hota hai, to loop roko: lamba tukda bhi usi `0` se shuru hota hai.
- Agar tukda 255 se upar hai, to loop roko: lamba tukda kam se kam 10 guna bada hai.

Ye lesson ka "har step par rules check karo" idea hai. Bure tukde ko kabhi subtree nahi milta.

**Step 3: length prune.** Ek call dekho jisme `left = 4 - part` numbers rakhne baaki hain aur `rest = n - pos` digits bache hain. Har number ko kam se kam 1 aur zyada se zyada 3 digits chahiye. To:

- agar `rest < left`, to digits kaafi nahi: koi number khaali rahega;
- agar `rest > 3 · left`, to digits bahut zyada: kuch bach jaayenge.

Dono case me is call se koi code nahi nikal sakta, aur hum turant laut jaate hain. Ye lesson ke matlab me ek **bound** hai: abhi koi rule nahi toota, par hum saabit kar sakte hain ki branch bekaar hai.

```python
def place(part, pos):
    if part == 4:
        if pos == len(s):
            found.append(".".join(cur))
        return
    left = 4 - part
    rest = len(s) - pos
    if rest < left or rest > 3 * left:
        return
    for size in range(1, 4):
        if pos + size > len(s):
            break
        piece = s[pos:pos + size]
        if size > 1 and piece[0] == "0":
            break
        if int(piece) > 255:
            break
        cur.append(piece)
        place(part + 1, pos + size)
        cur.pop()
```

Prune kitna bachata hai? Akeli strings par:

| string | prune ke bina calls | prune ke saath calls |
|---|---|---|
| `1111111111111` (13 digits) | 121 | 1 |
| `111111111111` (12 digits) | 121 | 13 |
| `25525511135` | 71 | 19 |
| `10203` | 18 | 15 |

13 se 16 digits ki 1000 strings wale hamare test par search prune ke bina 34059 calls karti hai aur prune ke saath theek 1000: har string ki ek call, jo turant dekh leti hai ki string bahut lambi hai. Lambi string par prune chamakta hai; chhoti string par tukda checks pehle hi zyadatar kaam kar dete hain.

> **Note:** Yahan bina prune ki search bhi chhoti hai: har string ki zyada se zyada 121 calls. Prune phir bhi likhne layak hai, kyunki ye muft hai aur kyunki ye samasya ka ek sach batata hai: jaise hi bache digits bache numbers me fit na ho sakein, branch mar chuki hai. Badi samasyaon me isi tarah ka bound search ko paas karata hai.

**Prune surakshit kyun hai?** Maan lo call `(part, pos)` ke neeche ek code hai. Tab uske bache `left` numbers theek `rest` digits use karte hain, aur har ek ke 1 se 3 digits hain. Jodne par, `left ≤ rest ≤ 3 · left`. To agar test fail hota hai, to is call ke neeche koi code nahi, aur laut jaane se kuch nahi khota. Prune sirf khaali subtrees hataata hai, to codes ka set aur unka kram nahi badalta.

Ek string ke kitne codes ho sakte hain? Code `{1, 2, 3}` me se chaar lambaiyon ki aisi choice hai jo milkar `n` ho, aur digits phir bhi unme se kuch ko galat bana sakte hain. To `n` digits ki string ke zyada se zyada utne codes ho sakte hain jitni aisi length choices hain:

| n | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|
| length choices | 1 | 4 | 10 | 16 | 19 | 16 | 10 | 4 | 1 |

Ye milkar 81 hain, leaves ki ginti. Sabse upar 19 hai 8 digits par, aur `11111111` wahan pahunchta hai, kyunki ones ka har tukda sahi number hai.

**Output sorted kyun nikalta hai?** Do codes lo aur pehla number dekho jahan unki lambaiyan alag hain. Wahan tak dono tree me ek hi raaste chalte hain, to wo ek hi call me hain. Wo call `size = 1`, phir 2, phir 3 try karti hai, aur bade size ko shuru karne se pehle chhote size ka poora subtree khatam karti hai. To us jagah chhote number wala code pehle milta hai. Koi sort nahi chahiye.

Chalo pehle sample, `s = 10203`, `n = 5`, par search haath se chalaate hain. Har line ek call aur uska kaam dikhati hai:

```text
place(0, 0)  left 4, rest 5: fits
  "1" -> place(1, 1)  left 3, rest 4: fits
    "0" -> place(2, 2)  left 2, rest 3: fits      ("02" is cut: leading zero)
      "2"   -> place(3, 3)  left 1, rest 2: fits
        "0"  -> place(4, 4)  part 4 but pos 4 < 5: not a code
        "03" is cut: leading zero
      "20"  -> place(3, 4)  left 1, rest 1: fits
        "3"  -> place(4, 5)  found 1.0.20.3
      "203" -> place(3, 5)  left 1, rest 0: prune
  "10" -> place(1, 2)  left 3, rest 3: fits
    "2" -> place(2, 3)  left 2, rest 2: fits
      "0"  -> place(3, 4)  left 1, rest 1: fits
        "3"  -> place(4, 5)  found 10.2.0.3
      "03" is cut: leading zero
    "20" -> place(2, 4)  left 2, rest 1: prune
    "203" -> place(2, 5)  left 2, rest 0: prune
  "102" -> place(1, 3)  left 3, rest 2: prune
```

15 calls, 2 codes, 4 prunes. Dekho prunes kahan chalte hain: `1.0.203` ke baad chauthe number ke liye kuch nahi bachta, aur `102` ke baad 3 numbers ke liye sirf 2 digits bachte hain.

Ab doosre sample ka ek hissa, `25525511135` aur `n = 11`, value check ko kaam karte dekhne ke liye:

```text
place(0, 0)  left 4, rest 11: fits
  "2"   -> place(1, 1)  left 3, rest 10 > 9: prune
  "25"  -> place(1, 2)  left 3, rest 9: fits
    "5"   -> place(2, 3)  left 2, rest 8 > 6: prune
    "52"  -> place(2, 4)  left 2, rest 7 > 6: prune
    "525" is above 255: break
  "255" -> place(1, 3)  left 3, rest 8: fits
    "2"   -> place(2, 4)  left 2, rest 7 > 6: prune
    "25"  -> place(2, 5)  left 2, rest 6: fits ... no code (511135 cannot make two numbers)
    "255" -> place(2, 6)  left 2, rest 5: fits ... finds 255.255.11.135 and 255.255.111.35
```

Prune bilkul upar chal jaata hai: `2` ke baad 3 numbers ke liye 10 digits bache hain, jo bahut zyada hain. Aur `525` apna loop `break` se rokta hai, kyunki `5255` aur bhi bada hota. Poori string 71 ki jagah 19 calls leti hai.

Chalo pehla code milne ke pal ke stack frames step by step likhte hain:

1. `place(0, 0)` ne `1` chuna hai; uska loop `size = 1` par hai.
2. `place(1, 1)` ne `0` chuna hai; uska loop `size = 1` par hai, aur ye `size = 2` se pehle `break` karega kyunki `02` 0 se shuru hota hai.
3. `place(2, 2)` ne `20` chuna hai; uska loop `size = 2` par hai. Pehle isne `2` try kiya, jiske subtree ko kuch nahi mila.
4. `place(3, 4)` ne `3` chuna hai; uska loop `size = 1` par hai.
5. `place(4, 5)` base case hai: 4 numbers aur `pos = 5 = n`. Ye `1.0.20.3` save karta hai.

Jab frame 5 lautta hai, frame 4 `3` pop karta hai aur `size = 2` try karta hai, par `pos + 2 > n`, to wo ruk jaata hai. Frame 3 `20` pop karta hai aur `203` try karta hai. Har frame sirf apna tukda undo karta hai. Choose, explore, unchoose ka poora anushasan yahi hai: ek frame `cur` ko ek tukde se badalta hai, aur kuch aur try karne se pehle `cur` ko theek waisa wapas rakhta hai jaisa use mila tha. Agar ek frame apna pop bhool jaata, to uske baad mile har code me ek extra tukda hota.

Ab galat mod. Har ek asli galti hai.

**Galat mod 1: leading-zero check nahi.** Iske bina `00001` koi nahi ki jagah 4 codes deta hai (`0.0.0.01`, `0.0.00.1`, `0.00.0.1` aur `00.0.0.1`), aur `10203` 2 ki jagah 4 codes deta hai, `1.02.0.3` aur `1.0.2.03` jud kar. Jis string me koi aisa 0 ho jo akela nahi, use extra codes milte hain. **Seekh: "number" ka ek format hota hai. Sirf value nahi, format check karo: `01` ki value 1 hai, par wo number ki tarah likha nahi gaya.**

**Galat mod 2: ek se khiski limit.** Ek learner `if value > 256: break` likhta hai. Jis test me 256 nahi, wo har test paas hota hai. `256256256256` par ye `0` ki jagah ek code print karta hai, aur `2562561` par 4 ki jagah 9 codes, jaise `2.56.256.1` aur `256.2.5.61`. **Seekh: theek seema wali values test karo: 255 paas hona chahiye, 256 fail.**

**Galat mod 3: aakhri number "baaki hissa" hai.** Ek learner sochta hai: "teen numbers ke baad chautha jo bacha hai wahi hai; mujhe bas uski lambai 1 se 3 chahiye." To chautha tukda kabhi check nahi hota. `1111300` deta hai `1.1.1.300`, aur `10000` deta hai `1.0.0.00`. **Seekh: jab tum aakhri step ko alag se sambhalo, to use bhi har wo rule paas karna chahiye jo baaki steps karte hain.**

**Galat mod 3b: text ki tarah tulna.** Ek learner tukde ko string rakhta hai aur `piece <= "255"` likhta hai. Text akshar-dar-akshar milta hai. To `"26" <= "255"` false hai, kyunki doosre akshar `6` aur `5` faisla karte hain, aur sahi number 26 reject ho jaata hai. `"3" <= "255"` bhi false hai. **Seekh: numbers ko numbers ki tarah milao. Pehle tukde ko `int` banao.**

**Galat mod 4: saari cuttings.** `2^(n-1)` cuttings wala brute force sahi hai, aur chhoti strings par kaafi tez hai. 13 se 16 digits ki 1000 strings par ye lagbhag 18 seconds leta hai. **Seekh: search aisi chuno ki har leaf jawab ho sake. Yahan leaves 4-number splits honi chahiye, saari cuttings nahi.**

**Galat mod 5: aadha prune.** Ek learner sirf `if rest > 3 * left: return` likhta hai. Ye ab bhi sahi hai: bahut kam digits wali branch baad me fail hoti hai, base case par ya jab tukda kat na sake. Bas ye zyada kaam karta hai. `1111` par aadha prune 15 calls karta hai, poora prune 10. **Seekh: chhoota prune jawab kabhi galat nahi karta, bas dheema; galat prune use galat kar deta hai. Shak ho to pehle prune saabit karo, phir jodo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case `part == 4` hai, aur kya ye `pos == n` check karta hai? Haan.
- Kya prune `rest < left or rest > 3 · left` hai? Haan.
- Kya lambaiyan 1, 2, 3 kram me try hoti hain? Haan, to output pehle se sorted hai.
- Kya dono tukda checks `break` karte hain? Haan: leading zero, aur 255 se upar ki value.
- Kya tukda sirf tab kata jaata hai jab `pos + size ≤ n`? Haan.
- Kya `cur` me har append ka pop hai? Haan.
- Kya hum codes ke baad ginti print karte hain, aur koi na ho to `0`? Haan.

[[code-tabs]]

Har language ki kuch baatein. Python aur JavaScript `cur` ko list rakhte hain aur base case par use dots se jodte hain. C++ chaar strings ko `+` se jodta hai. Java `cur` ko `ArrayDeque` me rakhta hai, `addLast` se jodta hai, `removeLast` se hataata hai, aur `String.join` se jodta hai. Har language me value check zyada se zyada 3 digits ke tukde par chalta hai, to `stoi`, `Integer.parseInt` aur `Number` kabhi 999 se bada kuch nahi dekhte.

C me tukde copy nahi hote: `place` yaad rakhta hai ki har tukda kahan shuru hota hai aur kitna lamba hai, aur `size` badhne ke saath value digit-dar-digit banata hai, to check `value > 255` ki koi keemat nahi. Ye code milte hi print karta hai; ginti baad me aati hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: jo codes ye paata hai, aur wo branches jinhe length prune turant rokta hai.

[[visual:ticket-codes-dry-run]]

### Time complexity kya hai?

Har string ki zyada se zyada 121 calls, har ek constant kaam ke saath, to time complexity har string ke liye `O(1)` aur kul `O(t)` hai, zyada se zyada 121 calls ke constant ke saath. Prune ke saath 13 ya zyada digits ki string 1 call leti hai. Cuttings wala brute force har string ke liye `O(2^(n-1) · n)` hai.

Poora aakaar ek baar dekhna madad karta hai. Kisi bhi string ka tree, checks ke kaatne se pehle, aisa dikhta hai:

```text
place(0, 0)                         1 call
  sizes 1, 2, 3                     3 calls
    sizes 1, 2, 3 each              9 calls
      sizes 1, 2, 3 each            27 calls
        base cases                  81 calls
```

Value check aur zero check is aakaar ke andar branches hataate hain, aur length prune poore levels hataata hai jab string 4 se 12 digits se door ho. 1000 strings ke liye worst case 121000 calls hai, Python me bhi second ka ek hissa; hamara reference sabse mushkil test par lagbhag 20 milliseconds leta hai.

### Space complexity kya hai?

Har string ke liye `O(1)`: zyada se zyada 5 frames, `cur` me 4 tukde, aur `found` me zyada se zyada 19 codes.

### Dilchasp observations

- Jawab chaar chhoti lambaiyon se tay hota hai. Jab jawab kuch chhoti choices se tay ho, to search unhi choices par honi chahiye.
- Length prune dono disha me kaam karta hai: bahut kam digits aur bahut zyada digits. Kai learners unme se sirf ek likhte hain.
- 13 se 16 digits ki strings ka jawab hamesha `0` hai, aur prune ye ek call me dhoondh leta hai. Statement inhe jaan-boojh kar allow karta hai, taaki solution ko ye pata ho.
- Recursion ki gehraai tay 4 hai. Ye 4 loops ke nest jaisa hi aakaar hai, par ek baar likha hua, aur prune ise kisi bhi level par rok sakta hai.
- Checks ek tay kram me chalte hain: pehle lambai fit, phir leading zero nahi, phir value. Saste tests pehle aate hain, aur bahut bada tukda uske neeche koi recursion shuru hone se pehle pakda jaata hai.
- Jawab is par nirbhar nahi ki hum dots kaise padhte hain, sirf is par ki wo kahan jaate hain. Isi liye hum lambaiyon ke saath kaam kar sakte hain aur base case tak code banate hi nahi.
- `0000` ka akela code `0.0.0.0` hai, aur `000000000000` ka koi code nahi: har number akela `0` hona chahiye, to saare zeros hon to code me theek 4 digits hote hain.

### Humne ise kaise jaancha

Humne reference ko `brute.py` se kai random strings par milaya: random digits, chaar asli numbers se bane codes, sirf `0`, `1` aur `2` wali strings (kai zeros), sirf `2`, `5` aur `6` wali strings (255 aur 256 ke paas kai tukde), aur bure aakhri tukde wale codes. Dono ko theek wahi lines print karni chahiye. Humne prune ke saath aur bina calls bhi gini; upar ki table unhi runs se aayi hai.

Galat solutions unhi tests par chalaye gaye. Leading-zero version `10203` aur `00001` jaisi strings par fail hota hai, 256 version `256256256256` par aur 2, 5 aur 6 se bhari strings par, aakhri number check na karne wala version `1111300`, `10000` aur bure tail wale 1000 codes ke test par, aur saari-cuttings version 13 se 16 digits ki 1000 strings par time se bahar ho jaata hai.

### Aam galtiyan

- `00`, `01` ya `010` allow karna.
- `256` allow karna, ya digits ko text ki tarah milana (`"30" > "255"` text ki tarah true hai).
- Aakhri number check na karna.
- Base case ka check `pos == n` bhool jaana, to har digit use na karne wale codes print hote hain.
- Lambaiyan 3, 2, 1 (lambi pehle) try karna, jo codes ulte kram me print karta hai.
- Code na hone par `0` ki jagah kuch bhi print na karna.

### Hamare tests kin edge cases ko jaanchte hain

1 se 3 digits; theek 4 digits; `0000`; 12 zeros; 13 se 16 digits; `255255255255` aur `256256256256`; `2560`; `00`, `01`, `256` ya `300` wala aakhri number; kai zeros wali strings; 2, 5 aur 6 se bhari strings; 9 codes wala `1202557`; 19 codes wala `11111111`, ek test me 200 baar bhi; aur ek saath 1000 random strings.

### Interview follow-ups

- "Codes ko text ke dictionary order me print karo." Hairani ki baat: ye wahi kram hai. Ek string ke do codes us pehle number tak ek jaise hain jiski lambai alag hai; wahan chhote wale me pehle hi dot hai jabki doosre me digit, aur dot har digit se pehle sort hota hai. To texts sort karne se theek hamari list milti hai. Values ke liye bhi yahi sach hai: us pehli jagah chhota tukda lambe ka prefix hai, to wo chhota number bhi hai. Kram kehne ke teen alag tareeke, aur teeno milte hain, kyunki leading zeros nahi hain.
- "Sirf codes gino." `cur` hatao aur un leaves ki ginti lautao jo codes hain. Search wahi rehti hai.
- "Code me `k` numbers hain, har ek 0 se `M` tak." Tab har number ke 1 se `d` digits hain, jahan `d` `M` ke digits ki ginti hai. Prune `rest < left` ya `rest > d · left` ban jaata hai, aur tree ki zyada se zyada `d^k` leaves hain.
- "Leading zeros allowed hain." Tab wo check hatao. Tree wahi hai, par zyada leaves codes ban jaati hain; `00001` ke 4 honge.
- "Har code ko score do aur sabse achha print karo." List ki jagah ab tak ka sabse achha rakho; search aur prune wahi rehte hain.
- "Dots ek lambe text ke beech me bhi gayab ho sakte hain, uske andar ke saare codes dhoondho." Har shuruaat aur ant try karo, aur har hisse par wahi search chalao.

**Seekh: likhne se pehle apni search ki leaves gino. Yahan sahi leaves chaar lambaiyan chunne ke 81 tareeke hain, aur length prune unhe bhi hataata hai jo fit nahi ho sakti; galat leaves saari `2^(n-1)` cuttings hain.**
