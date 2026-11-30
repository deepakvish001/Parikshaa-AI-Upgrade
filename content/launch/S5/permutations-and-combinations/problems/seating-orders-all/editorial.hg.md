## Samasya

**`n` alag guests ka `n` chairs par har seating order print karo. Chairs left se bharo, aur har chair ke liye free guests ko list ke kram me try karo. Phir print karo ki kitne orders hain.**

```text
Input        Output
2            jai uma
jai uma      uma jai
             2
```

Chair 0 pehle jai ko try karti hai. Sirf uma bachi hai, to wo chair 1 leti hai: pehla order `jai uma` hai. Phir jai uthta hai, uma chair 0 leti hai, aur jai uske bagal me baithta hai: `uma jai`. Do guests se 2 orders bante hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me kuch bhi likhne se pehle output ke kram ke baare me poochho. "Kya orders naam ke hisaab se sorted chahiye, ya kisi aur kram me?" Yahan jawab na alphabetical hai na apni marzi ka: ye wo kram hai jo guests ko list ke kram me try karne se nikalta hai. Orders ka sahi set alag kram me ho to galat jawab hai.

Chalo statement ko uske **key hisson** me todte hain:

- **`n` guests** aur **`n` chairs** hain. Har guest ko **theek ek** chair milti hai, to ek seating order saare guests ki ek arrangement hai: ek **permutation**.
- Guests ka **number list me unki position se** hai, `0` se. Naam sirf wo hain jo hum print karte hain.
- Kram tay hai: **pehle chair `0`**, aur har chair ke liye free guests **list ke kram me** try hote hain.
- To pehla order **khud list** hai, aur aakhri order **ulti list** hai.
- Kram **alphabetical nahi** hai. Agar list `tej adi ria` hai, to output `tej` se shuru hota hai.
- Saare orders ke baad unki **ginti** print karo. `n` guests ke liye ye `n!` hai, par hum formula nahi, apni recursion ki leaves ginenge.
- `seatAll` **recursive** hona chahiye. Ye **ek shared list** `cur` aur **ek shared array** `used` use karta hai, aur har try ke baad dono ko theek karta hai. Yahi theek karna **backtracking** hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int seatAll(const vector<string>& names, vector<bool>& used, vector<int>& cur, string& lines) {
    // base case: cur has n guests: write one line, return 1
    // for every guest g in list order: skip if used
    //     seat g (mark, push), recurse, unseat g (pop, unmark)
    // return the number of orders found below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (jo guests baith chuke hain, aur kaun free hai) aur bahar kya aata hai (judi hui lines, aur ek ginti).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab ek order hai: wo akela guest.
- `n` kitna bada hai? **Zyada se zyada 8.** To zyada se zyada 8! = 40320 orders.
- Kya do naam same ho sakte hain? **Nahi.** Har guest alag hai, to koi order do baar nahi aata.
- Kya naam sorted hain? **Nahi.** Wo kisi bhi kram me aa sakte hain, aur wo kram maayne rakhta hai.
- Naam kitna lamba hai? **1 se 4 letters.** 8 guests ke saath, sab milakar zyada se zyada 14 letters.

> **Note:** Aakhri limit sirf output ke size ke liye hai. 4 letters ke 8 naamon ke saath 40320 lines lagbhag 1.5 MB hoti. Sab milakar 14 letters ke saath, spaces aur newline ko milakar har line me zyada se zyada 22 characters hain, aur output lagbhag 866 KB hai.

### Output ke baare me sawaal

- Kitni lines? **`n! + 1`**: har order ki ek aur ginti ki ek.
- Line par kya hai? **Chairs `0` se `n − 1` par baithe naam**, ek-ek space se alag.
- Kya kram apni marzi ka hai? **Nahi.** Ye list-ke-kram-me-try wala kram hai.
- Kya ginti overflow ho sakti hai? **Nahi.** Wo zyada se zyada 40320 hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 1, names: om
om
1
```

**Kyun ye example?** Ye sabse chhota case hai. Ek chair, ek guest, ek order. Achhi recursion ise ek step ke baad base case se sambhal leti hai aur kisi khaas code ki zaroorat nahi.

```text
n = 2, names: jai uma
jai uma
uma jai
2
```

**Kyun ye example?** Ye pehla sample hai. Ye search ki do chaalein dikhata hai: ek guest ko bithao, aur baad me usi guest ko uthao taaki agla guest wahi chair try kar sake.

```text
n = 3, names: tej adi ria
tej adi ria        chair 0 = guest 0
tej ria adi
adi tej ria        chair 0 = guest 1
adi ria tej
ria tej adi        chair 0 = guest 2
ria adi tej
6
```

**Kyun ye example?** Ye doosra sample hai. Output blocks me hai: chair 0 par guest `0` wale saare orders, phir guest `1` wale, phir guest `2` wale. Har block ke andar baaki do guests phir list ke kram me aate hain. Ye ye bhi dikhata hai ki kram alphabetical nahi, kyunki `tej` `adi` se pehle aata hai.

Hand run aur dry run ke liye hum pehla sample lenge: usme har tarah ka step hai aur wo itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Chair 0 ke `n` vikalp hain. Wo bhar jaaye to chair 1 ke `n − 1` vikalp, aur aise hi aage. To `n × (n − 1) × ... × 1 = n!` orders hain.
- Har order ko uske guests ki **positions** ki list ki tarah likho. `tej adi ria` ke chhah orders hain `0 1 2`, `0 2 1`, `1 0 2`, `1 2 0`, `2 0 1`, `2 1 0`. Ye **dictionary order** me hain. To maanga gaya kram position lists ka dictionary order hai.
- "chair 0 par guest `g`" wala block **baaki** guests ke saare orders ki poori list hai, har ek ke aage `g`. Ye wahi samasya hai ek guest kam ke saath: ek recursion.
- Output me `n!` lines hain, to unhe likhne se tez kuch nahi ho sakta.

### Brute force

Python me ek library function hai jo saara kaam kar deta hai. `itertools.permutations(names)` positions `0` se `n − 1` tak ki arrangements dictionary order me deta hai. Ye items ko position se dekhta hai, value se nahi, to naam sorted na hon tab bhi theek wahi list ka kram deta hai jo hume chahiye.

Chalo pehle sample par haath se chalaate hain:

```text
permutations(["jai", "uma"])
  ("jai", "uma")     positions 0 1
  ("uma", "jai")     positions 1 0
count = 2
```

```python
out = [" ".join(p) for p in permutations(names)]
out.append(str(len(out)))
```

Ye hamara `brute.py` hai. Ye sahi hai, aur `n ≤ 8` ke liye tez hai. Par ye idea chhupa deta hai. Java aur C me aisa function nahi hai, interviewer tumse ise likhne ko kahega, aur is chapter ki agli samasyaon (duplicates chhodna, sirf `k` guests chunna, jaldi rukna) ko khud recursion chahiye. To chalo ise banate hain.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `seatAll(cur)` sahi kram me har wo poora order print karta hai jo `cur` ke guests se shuru hota hai, aur lautata hai ki kitne print kiye.

Is vaade ke saath function chhota hai:

- **Base case:** `cur` me `n` guests hain. Har chair bhari hai, to `cur` ek poora order hai. Use ek line ki tarah likho aur `1` lautao.
- **Recursive case:** agli chair, chair `len(cur)` hai. Har guest `g` ke liye `0` se `n − 1` tak, **list ke kram me**: agar `g` pehle se baitha hai to chhod do. Warna `g` ko bithao (`used[g]` set karo, `g` ko `cur` par push karo), `seatAll(cur)` call karo, uski ginti `ways` me jodo, aur phir `g` ko **uthao** (pop karo, `used[g]` clear karo). `ways` lautao.

```python
def seat_all(names, used, cur, lines):
    n = len(names)
    if len(cur) == n:
        lines.append(" ".join(cur))
        return 1
    ways = 0
    for g in range(n):
        if used[g]:
            continue
        used[g] = True
        cur.append(names[g])
        ways += seat_all(names, used, cur, lines)
        cur.pop()
        used[g] = False
    return ways
```

Kram sahi kyun hai? Loop agli chair pehle guest `0` ko deta hai, phir guest `1` ko, aur aise hi aage. Vaade ke hisaab se, guest `g` wali call wo saare orders print karti hai jo `cur` plus `g` se shuru hote hain, aur wo loop ke agle guest par jaane se pehle print ho jaate hain. To orders is chair ke guest ke hisaab se blocks me aate hain, aur blocks list ke kram me hain. Ye theek position lists ka dictionary order hai.

Ginti sahi kyun hai? Har order ek leaf hai, aur har leaf 1 lautati hai. Har andar wali call apne bachchon ko jodti hai. To sabse upar wali call leaves ki ginti lautati hai, jo `n!` hai.

Chhoti calls par bharosa kyun karein? Khaali chairs ki ginti dekho. `e` khaali chairs wali call sirf `e − 1` khaali chairs wali calls karti hai. `n` steps ke baad hum 0 khaali chairs par pahunchte hain, base case, jo pakka sahi hai: ek poora order, ek baar likha gaya. Agar vaada `e − 1` ke liye sach hai, to loop use `e` ke liye sach bana deta hai. Yahi induction hai.

#### Doosre sample ka recursion tree

Har node `cur` dikhata hai. Edges dikhate hain ki agli chair kaunsa guest leta hai.

```text
                                   []
                 tej /             | adi             \ ria
               [tej]             [adi]              [ria]
          adi /   \ ria      tej /   \ ria      tej /   \ adi
   [tej adi]  [tej ria]  [adi tej]  [adi ria]  [ria tej]  [ria adi]
       | ria     | adi      | ria      | tej      | adi      | tej
   [tej adi   [tej ria   [adi tej   [adi ria   [ria tej   [ria adi
    ria]       adi]       ria]       tej]       adi]       tej]
```

Root ke 3 bachche hain, unme se har ek ke 2, aur unme se har ek ka 1: `3 × 2 × 1 = 6` leaves. Leaves ko **left se right** padho, to wo output ki chhah lines hain. Tree me `1 + 3 + 6 + 6 = 16` calls hain aur wo `n + 1 = 4` calls gehra hai.

#### Stack frames, step by step

Ye pehla sample hai jaisa call stack use dekhta hai. Har line ek ghatna hai; indentation gehraai hai. `cur` aur `used` **shared** hain: poori search ke liye ek list aur ek array.

```text
f(cur=[], used=[F, F])          g = 0: seat jai, cur=[jai], used=[T, F]
  f(cur=[jai])                    g = 0 is used, skip; g = 1: seat uma, cur=[jai, uma]
    f(cur=[jai, uma])               leaf: write "jai uma", returns 1
  f(cur=[jai])                    ways = 1; unseat uma, used=[T, F]; loop ends, returns 1
f(cur=[])                       ways = 1; unseat jai, used=[F, F]
f(cur=[])                       g = 1: seat uma, cur=[uma], used=[F, T]
  f(cur=[uma])                    g = 0: seat jai, cur=[uma, jai], used=[T, T]
    f(cur=[uma, jai])               leaf: write "uma jai", returns 1
  f(cur=[uma])                    ways = 1; unseat jai, used=[F, T]; g = 1 is used, skip; returns 1
f(cur=[])                       ways = 2; unseat uma, used=[F, F]; returns 2
```

Aakhri line `2` print karti hai. Har bithane ka usi frame me theek ek uthana hai, to jab sabse upar wali call lautati hai, `cur` khaali hai aur `used` phir se poora false hai, bilkul waise jaise caller ne diye the.

> **Note:** Java aur C me hum `cur` ko ek fixed array aur ek `depth` ki tarah rakhte hain. Guest `g` ko bithana `cur[depth] = g` likhta hai, aur usi depth par agla try use bas overwrite kar deta hai, to pop karne ko kuch nahi. Par `used[g]` ko phir bhi haath se clear karna padta hai. C++ aur Python versions iski jagah list push aur pop karte hain. Dono theek hain.

#### Ek galat mod jo dekhne laayak hai

Pehli galti hai call ke baad `used[g] = False` bhool jaana. Pop phir bhi hota hai, to `cur` theek dikhta hai. Par guest baitha hua mark rehta hai. Pehla sample trace karo: `jai uma` likhne ke baad dono guests used mark hain. Wapas upar, loop `g = 1` try karta hai, `used[1]` true dekhta hai, aur ruk jaata hai. Output hai `jai uma` aur ginti `1`. **Seekh: call se pehle jo badlo, call ke baad wo wapas karo. Do badlaav (push aur mark) ko do undo (pop aur unmark) chahiye.**

Doosri galti ginti ke baare me hai. Function ke upar `count++` likhna lubhata hai, "ek call aur, ek jawab aur". Par andar wali calls jawab nahi hain; sirf leaves jawab hain. Do guests ke liye tree me 5 calls aur 2 leaves hain, to wo program `5` print karta hai. Chaar guests ke liye wo `24` ki jagah `65` print karta hai. **Seekh: wahan gino jahan jawab poora hota hai, base case me.**

Teesri galti ek alag method hai jo bahut log yaad se jaante hain: **swap method**. Chair `d` ke liye, guests `d` se `n − 1` me se har ek ko jagah `d` par swap karo, `d + 1` par recurse karo, aur wapas swap karo. Ye har order theek ek baar list karta hai, to ginti sahi hai. Par is editorial ki pehli list dekho, anu, ravi, om. Swap method deta hai:

```text
anu ravi om
anu om ravi
ravi anu om
ravi om anu
om ravi anu      asked: om anu ravi
om anu ravi      asked: om ravi anu
```

Jab `om` chair 0 par swap hota hai, `anu` us jagah chala jaata hai jo `om` ne chhodi, to uske peeche ke guests `ravi anu` hain, ab list ke kram me nahi. Lines 5 aur 6 aapas me badli hui nikalti hain. 2 guests ke saath dono methods ek jaisa dete hain, isliye ye bug chhote tests par chhup jaata hai. **Seekh: swap method sahi set deta hai, used-array method sahi kram deta hai. Method wo chuno jo statement maangta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case "`cur` me `n` guests" hai, `n − 1` nahi? Haan.
- Kya loop har baar `0` se **saare** guests par chalta hai, aur used walon ko chhodta hai? Haan. Aakhri baithe guest ke baad se shuru karne par combinations milte, orders nahi.
- Kya loop list ke kram me hai, `0` se `n − 1` tak? Haan.
- Kya har bithane ke liye call ke turant baad ek uthana (pop aur unmark) hai? Haan.
- Kya ginti sirf base case se judti hai? Haan, base case 1 lautata hai aur baaki jodte hain.
- Kya output ek string ya list me banakar ek baar print hota hai? Haan: kuch languages me 40320 alag prints dheeme hain.
- C me, kya buffer kaafi bada hai? Zyada se zyada 35 characters ki 40320 lines `40320 × 36` bytes me aa jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain, guests jai aur uma. Frames dikhate hain ki har guest chair leta hai, leaf poori row likhti hai, aur har guest phir uthta hai jab ginti wapas 2 tak aati hai.

[[visual:seating-dry-run]]

### Time complexity kya hai?

Calls gino. Gehraai `d` par `n × (n − 1) × ... × (n − d + 1)` calls hain, aur saari gehraaiyon ka jod `e × n!` se kam hai, lagbhag `2.72 × n!`. Har call `n` steps ka loop chalati hai, aur har leaf `n` naamon ki line banati hai. To time `O(n! · n)` hai. Time complexity isse bahut behtar nahi ho sakti, kyunki output khud `n` naamon ki `n!` lines hai. `n = 8` ke liye ye 40320 lines aur lagbhag 109601 calls hain: har language me ek second se kaafi kam.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1` frames hain, aur `cur` aur `used` me `n` items har ek, to search `O(n)` leti hai. Ikattha output `O(n! · n)` hai, jo hume waise bhi banana hai.

### Dilchasp observations

- Maanga gaya kram **positions** ka dictionary order hai. Agar pehle naam sort kar do, to wahi code orders ko alphabetical kram me print karta hai.
- Pehli line list hai aur aakhri line ulti list. Line `(n − 1)! + 1` pehli line hai jisme chair 0 par guest `1` hai.
- Har guest theek `(n − 1)!` orders me chair 0 par baithta hai.
- Tree me `n!` leaves hain par andar ki calls leaves se sirf ek chhote factor (`e` se kam) se zyada hain, to use banana output ke mukaable sasta hai.

### Aam galtiyan

- `used[g]` unmark karna bhoolna: sirf pehla order nikalta hai.
- Leaves ki jagah calls ginna: ginti tree ka size ban jaati hai.
- Swap method use karna: `n = 3` se sahi orders galat kram me.
- Naam sort karna: output list ke hisaab se chalna chahiye, alphabet ke nahi.
- Loop `0` ki jagah aakhri baithe guest se shuru karna: ye combinations list karta hai, orders nahi.
- 40320 lines ke output me dheeme print se line by line print karna.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1`; ulte alphabetical kram me do guests; girte kram me naam; aise naam jo ek doosre ke prefix hain (`abc ab a`); pehle se sorted naam; alag-alag lambai ke naam; 4 letters ke naamon ke saath `n = 7` (sabse lambi lines); aur `n = 8`, sabse lamba output, 40321 lines.

### Interview follow-ups

- "Kuch guests ka naam same hai, aur ek hi order do baar print nahi hona chahiye." Sort karo, phir guest `g` ko chhodo jab wo guest `g − 1` ke barabar ho aur guest `g − 1` baitha na ho. Ye `used[i − 1]` rule hai, is chapter ki samasya `distinct-arrangements-with-repeats`.
- "Sirf line number `k` print karo." List ki zaroorat nahi: har guest se `(n − 1)!` lines shuru hoti hain, to `k` seedha bata deta hai ki chair 0 par kaun hai, aur aise hi aage. Ye factorial number system hai.
- "Ek order diya hai, agla print karo." Order ko right se dekho; ye tum `next-roll-number` me karoge.
- "Bina recursion ke karo." List se shuru karo aur next permutation ko `n! − 1` baar call karo.
- "`n` me se sirf `k` guests chuno, kram maayne nahi rakhta." Ye ek combination hai: loop `0` ki jagah aakhri chune guest ke baad se shuru hota hai. Ye tum `team-picks-k-of-n` me karoge.

**Reflection: subsets wale chapter me tree ka har level ek item tha do vikalpon ke saath; yahan har level ek chair hai jiske vikalp "har free guest" hain, aur used array hi wo cheez hai jo saare guests par loop ko permutations ki list me badal deti hai.**
