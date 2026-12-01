## Samasya

**Jhandiyon ki `t` lines hain. Ek line `n` lowercase letters ki string `s` hai, har jhandi ke rang ka 1 letter. 26 rangon me se koi bhi use karke kam se kam jhandiyan dobara rango, taaki koi 2 padosi jhandiyan same rang ki na hon. Pehli aur aakhri jhandi padosi nahi hain. Har line ke liye sabse kam repaints print karo.**

```
Input:
3
6
aabbbc
4
xyzw
7
mmmmmmn

Output:
2
0
3
```

`aabbbc` me 2 `a` jhandiyan takraati hain, aur 3 `b` jhandiyan takraati hain. 2nd `a` aur beech wala `b` rangne se sab theek ho jaata hai, jaise `axbybc`: 2 repaints. `xyzw` me koi takraav nahi: 0. `mmmmmmn` me 6 `m` jhandiyon me har 2nd jhandi rangni hai, jaise `mxmxmxn`: 3 repaints.

## Samasya samjho

Kahaani: Ganesh Chaturthi ke liye Sameer Mumbai me apni chawl ki gali ke aar-paar kaagaz ki jhandiyan taangta hai. Same rang ki 2 padosi jhandiyan 1 lambi jhandi jaisi dikhti hain. Wo jhandiyan dobara rang sakta hai. Kahaani ke bina: string me kam se kam characters badlo taaki koi 2 paas-paas ke characters barabar na hon. String ek seedhi line hai, circle nahi, aur chunne ke liye 26 letters hain.

Is chapter me koi topic tag nahi. Clue ke liye statement padho.

**Statement me clue.** Statement ke 3 hisse method tay karte hain.

- **"No 2 neighbouring flags".** Sirf paas-paas ki jhandiyon ki jodiyan maayne rakhti hain. Door ki jhandi jhandi `i` se nahi takra sakti. Jab bhi sirf padosi maayne rakhein, baayen se daayen 1 walk, har jhandi aur uske theek pehle wali jhandi ko dekhte hue, aksar kaafi hai.
- **"Any of the 26 colours".** Rangi hui jhandi ke zyaada se zyaada 2 padosi hain, to uske liye zyaada se zyaada 2 rang mana hain. 26 rangon ke saath hamesha ek khaali rang hai. Matlab hume kabhi sochna nahi padta ki kaun sa rang lagaayein, sirf ye ki kaun si jhandiyan rangein.
- **"The first and the last flag are not neighbours".** Line seedhi hai. Jhandi 0 ka sirf daayan padosi hai, aur jhandi `n - 1` ka sirf baayan. Ye vaakya theek wahi jagah hai jahan is problem ka edge jaal rehta hai.

> **Note:** Jo line "circle nahi" hai wo jawab badal deti hai. Circle me pehli aur aakhri jhandi bhi takraatin. Siron wala vaakya do baar padho; wahi tay karta hai ki jhandi 0 kisse compare hoti hai.

Size limits: `n` `2 · 10^5` tak aur `n` ka sum `2 · 10^5` tak. To har test lagbhag O(`n`) chahiye. Koi bhi O(`n^2`) idea ek lambi line ke liye bhi bahut dheema hai.

Hal ka dhaancha:

```
read t -> for each test: read n and s -> walk i = 1 .. n-1, repaint when s[i] == s[i-1] -> print the count
```

## Hal tak pahuncho

**Pehla idea: runs dekho.** Run paas-paas ki barabar jhandiyon ka block hai. `aabbbc` me runs `aa`, `bbb` aur `c` hain. Alag runs ki jhandiyan kabhi nahi takraatin: jahan 1 run khatm hota hai aur agla shuru, wahan rang definition se alag hain. To hum har run ko alag se theek kar sakte hain aur kharche jod sakte hain.

**Example 1:** 2 ka run, `aa`.

**Kyun ye example?** Ye sabse chhota takraav hai. 2 me se 1 jhandi badalni padegi, aur kisi bhi 1 ko badalna kaafi hai: 1 repaint.

**Example 2:** 3 ka run, `bbb`.

**Kyun ye example?** Ye dikhata hai ki hum jhandiyan ginte hain, takraane wali jodiyan nahi. 2 takraane wali jodiyan hain: (1st, 2nd) aur (2nd, 3rd). Lekin dono jodiyan beech wali jhandi share karti hain. Sirf beech wali jhandi rango, `byb`, aur dono takraav khatm. 1 repaint, 2 nahi.

**Example 3:** 6 ka run, `mmmmmm`.

**Kyun ye example?** Ye lamba, even run hai. 2nd, 4th aur 6th jhandi rango: `mxmxmx`. Ye 3 repaints hain. Kya 2 se ho sakta hai? Jodiyan (1st, 2nd), (3rd, 4th) aur (5th, 6th) dekho. Ye koi jhandi share nahi karti. Har jodi me 2 barabar jhandiyan hain, to har jodi ko kam se kam 1 apna repaint chahiye. 3 jodiyan, to kam se kam 3 repaints.

**Example 4:** 5 ka run, `ttttt`.

**Kyun ye example?** Ye odd hai. Alag jodiyan (1st, 2nd) aur (3rd, 4th) hain, aur 5th jhandi bachti hai: kam se kam 2 repaints. 2nd aur 4th jhandi rangna, `txtxt`, kaam karta hai. To 2.

Ise ek table me jodo:

| Run length `L` | Alag takraane wali jodiyan | Sabse kam repaints |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 1 | 1 |
| 4 | 2 | 2 |
| 5 | 2 | 2 |
| 6 | 3 | 3 |

**Rule:** length `L` ke run ko `L div 2` repaints chahiye, aur jawab saare runs par `L div 2` ka sum hai.

**Proof, 2 hisson me.**

- *Lower bound.* Length `L` ke run me jodiyan (1st, 2nd), (3rd, 4th), aur aage lo. Ye `L div 2` hain, koi jhandi share nahi karti, aur har ek me 2 barabar padosi hain. Jodi tabhi theek hoti hai jab uski 2 me se kam se kam 1 jhandi rangi jaaye, aur in alag jodiyon me 1 repaint sirf us jodi ko theek kar sakta hai jisme wo jhandi hai. To is run me kam se kam `L div 2` repaints chahiye, aur runs jhandiyan share nahi karte.
- *Construction.* Har run ki 2nd, 4th, 6th, ... jhandi rango. Har rangi jhandi ko apne baayen aur daayen padosi se alag rang milta hai; 26 rangon ke saath hamesha 1 hai. Ab koi 2 padosi match nahi karte: run ke andar rakhi hui jhandiyan kabhi paas-paas nahi, aur run ki seema par rang pehle se alag the.

To minimum theek `L div 2` ka sum hai.

**Yahi cheez 1 seedhi walk ki tarah.** Hume runs dhoondhne ki bhi zaroorat nahi. `i` ko 1 se `n - 1` tak chalao. Agar `s[i]` `s[i - 1]` ke barabar hai, `s[i]` ko rango aur gino. Run ke andar ye 2nd jhandi rangta hai, phir 3rd jhandi rangi hui 2nd se match nahi karti, phir 4th 3rd se match karti hai aur rangti hai, aur aage: theek har 2nd jhandi, har run me `L div 2`. Code me hum `*` likhte hain "dono padosiyon se alag rang" ke liye. `*` letter nahi hai, to wo kabhi asli jhandi ke barabar nahi hota, aur walk ko bas itna hi jaanna hai.

`aabbbc` par haath se walk: `i = 1`: `a` barabar `a`, rango, ginti 1, line ab `a*bbbc` hai. `i = 2`: `b` vs `*`, theek. `i = 3`: `b` barabar `b`, rango, ginti 2: `a*b*bc`. `i = 4`: `b` vs `*`, theek. `i = 5`: `c` vs `b`, theek. Jawab 2.

**Ek lalchane wala galat mod: takraane wali jodiyan gino.** "Barabar padosiyon ki har jodi ek problem hai, to jawab aisi jodiyon ki ginti hai." `aabbbc` ke liye ye 1 + 2 = 3 deta hai. **Lekin ye galat jawab deta hai!** Beech wala `b` 2 jodiyon me hai, aur uska 1 repaint dono theek kar deta hai. Jodiyon ki ginti sirf upper bound hai. Example 2 sabse chhota case hai jahan ye tootta hai.

**Doosra galat mod: aakhri run bhoolna.** Agar run formula seedha code karo, to ek counter `run` rakhte ho aur jab bhi rang badle `run div 2` jodte ho. Ye aakhri run ke alaava har run ke liye sahi hai: aakhri run ke baad kuch alag nahi aata, to uska kharcha kabhi nahi judta. `mmmmmmn` bug chhupata hai, kyunki uska aakhri run akela `n` hai, keemat 0. `abb` use dikhata hai: run `bb` aakhri hai, aur program 1 ki jagah 0 print karta hai. Fix hai loop ke baad ek baar aur `run div 2` jodna. Greedy walk me bhoolne ke liye aisa koi step nahi, ye 1 wajah hai ki hum use pasand karte hain. Walk me hi ek milti-julti chook bhi hai: `s[i]` ko rangi hui 1 ke bajaay *original* baayen jhandi se compare karna. Tab run ki har jhandi apne baayen padosi se match karti hai, aur walk phir se saari jodiyan ginta hai, pehla galat mod bhes badal kar.

**Walk kahan se shuru hoti hai?** `i = 1` par, `i = 0` par nahi. Jhandi 0 ka koi baayan padosi nahi, to use compare karne ke liye kuch nahi. Ye chhoti si baat lagti hai, aur is problem me yahi poora jaal hai. Kyun, ye dekho.

Python me `i = 0` ke liye `s[i - 1]` `s[-1]` hai, aur negative index end se ginta hai: `s[-1]` **aakhri** jhandi hai. To loop `for i in range(n)` chupchaap jhandi 0 ko jhandi `n - 1` se compare karta hai, jaise line circle ho. Python koi error nahi deta. `aba` jaisi line par pehli aur aakhri dono jhandiyan `a` hain, loop jhandi 0 rangta hai, aur 1 print karta hai. Sahi jawab 0 hai, kyunki pehli aur aakhri jhandi padosi nahi. 1 jhandi wali line par `s[-1]` khud wahi jhandi hai, to line "khud se takraati" hai aur loop 0 ki jagah 1 print karta hai.

C++ aur Java me wahi galti `s[-1]` padhti hai. Java me ye `ArrayIndexOutOfBoundsException` ya `StringIndexOutOfBoundsException` phenkta hai, jo kam se kam pehle hi test par dikh jaata hai. C++ me ye undefined behaviour hai: `s[-1]` string se pehle jo bhi byte pada ho padhta hai, aur program random jawab de sakta hai, crash ho sakta hai ya chalta hua lag sakta hai. Sirf Python bug ko ek chupchaap galat jawab me badalta hai jo samples pass kar leta hai.

> **Note:** Har loop jo `s[i - 1]` dekhta hai `i = 1` se shuru hona chahiye, aur har loop jo `s[i + 1]` dekhta hai `i = n - 2` par rukna chahiye. Submit se pehle program ko `n = 1` par chalao. Ye wo test hai jahan line ke dono sire ek hi jhandi hain.

### Brute force

Rangne wali jhandiyon ka har set try karo, chhote sets se upar. Set tab chalta hai jab koi 2 padosi jhandiyan dono rakhi hui aur barabar na hon; rangi jhandiyon ko hamesha khaali rang mil jaata hai. Jo pehla size chale wahi jawab hai.

```
for k = 0 .. n:
    for each set C of k flags:
        if no i has: i-1 and i both outside C, and s[i] == s[i-1]:
            print k, stop
```

Ye `2^n` sets tak try karta hai, har ek O(`n`) me check. Ye saaf sahi hai, kyunki sab kuch try karta hai, aur `n ≤ 12` ke liye theek hai. `n = 2 · 10^5` ke liye namumkin. Hamara `brute.py` chhoti lines par ise use karta hai aur, lambi lines par, "pichhli jhandi rakhi gayi ya rangi gayi?" par ek chhota dynamic programme, jo bhi greedy walk par nirbhar nahi.

### Optimal

`i = 1` se walk:

```
changes = 0
for i = 1 .. n-1:
    if s[i] == s[i-1]:
        s[i] = '*'
        changes = changes + 1
print changes
```

1 pass, har test O(`n`), total O(sum of `n`).

**C++.** `n` aur string `cin >> n >> s;` se padho. `s[i] = '*'` local copy badalta hai, jo theek hai. Ginti `int` me fit hoti hai: zyaada se zyaada `10^5`. Output 1 `string` me banao. Loop `int i = 1` se shuru karo.

**Java.** `String` badli nahi ja sakti, to `char[] s = line.toCharArray()` lo. `BufferedReader` se padho, `n` ke liye 1 line aur string ke liye 1 line. Yahan `i = 0` se loop `s[-1]` par throw karta, to Java kam se kam turant bata deta hai.

**Python.** String ko list me badlo, `s = list(...)`, kyunki strings badli nahi ja sakti. Yaad rakho ki `s[-1]` legal hai aur aakhri element matlab hai, to galat start index kabhi crash nahi karta.

**JavaScript.** `split("")` characters ka array deta hai. JavaScript me `s[-1]` `undefined` hai, to 0 se loop `undefined` se compare karta aur `i = 0` par kuch nahi ginta; kismat se sahi, design se nahi. Phir bhi 1 se shuru karo.

## Code likho

Type karne se pehle check karo:

- Kya loop `i = 1` se shuru hota hai?
- Kya comparison updated `s[i - 1]` use karta hai, taaki rangi jhandi ab match na kare?
- Kya 1 jhandi wali line 0 print karti hai?
- Kya har test ke liye ginti 0 par reset hoti hai?
- Kya har test ki theek 1 line hai?

[[code-tabs]]

Saare 5 versions jhandi 1 se line ke end tak chalte hain. Jab koi jhandi apni baayen wali jhandi ke barabar ho, use `*` se badalte hain aur ginti me 1 jodte hain. Har test apni ginti 1 line par print karta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo sample 1 par Python version dekhte hain.

[[visual:repaint-dry-run]]

`aabbbc` me walk jhandi 1 aur jhandi 3 rangti hai: 2 repaints. `xyzw` me kuch match nahi: 0. `mmmmmmn` me ye jhandiyan 1, 3 aur 5 rangti hai, aur jhandi 6, `n`, alag hai: 3 repaints. Har frame me `i` 1 se shuru hota hai; jhandi 0 kabhi compare nahi hoti.

Edge cases haath se:

- `n = 1`: koi jodi hi nahi, jawab 0. 0 se shuru hone wala galat loop 1 print karta hai.
- Pehli aur aakhri jhandi barabar, jaise `aba`: 0, kyunki wo padosi nahi.
- 3 ka run, `aaa`: 1, 2 nahi.
- Line ke end par run, jaise `abb`: 1. Jo version run ka kharcha sirf tab jodta hai jab uske baad alag rang aaye, wo is run ko kabhi nahi jodta.
- Saari jhandiyan barabar, `n = 2 · 10^5`: `10^5` repaints.
- Koi barabar padosi nahi: 0.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests sirf letters `a`, `b` aur `c` aur 10 jhandiyon tak ki lines use karte hain, to runs aur barabar siron wali lines aam hain. Hamari walk har seed par brute force se match hui. `i = 0` se shuru hone wala version hamare 34 me se 21 tests par fail hua, aur saare samples pass kar gaya, kyunki kisi sample line me 1 jhandi nahi ya wo same rang se shuru aur khatm nahi hoti.

**Time complexity:** har test O(`n`), total O(sum of `n`).

**Space complexity:** line ki copy ke liye O(`n`).

Dilchasp observations:

- **Alag jodiyan lower bound deti hain.** "In me se har jodi ko apna repaint chahiye" minimum prove karne ka standard tareeka hai.
- **26 rang rang ka chunaav free bana dete hain.** Sirf 2 rangon ke saath problem alag hoti: poori line `abab...` ya `baba...` me majboor hoti.
- **Greedy walk run formula ke barabar hai.** Jab bhi jhandi baayen padosi se match kare tab rangna har run ki har 2nd jhandi rangta hai.

Aam galtiyan:

- Repaints ki jagah takraane wali jodiyan ginna.
- Rangi hui ke bajaay original `s[i - 1]` se compare karna, jo har jodi phir se ginta hai.
- Run-length version me aakhri run kho dena.
- Line ko circle maanna.
- Loop `i = 0` se shuru karna.

**Is problem ka jaal: index 0 ka edge aur `n = 1`.** Padosiyon par loop wahan se shuru hona chahiye jahan padosi ho. `i = 0` se shuru karna `s[-1]` padhta hai. Python me wo aakhri jhandi hai, to line chupchaap circle ban jaati hai: `aba` 1 print karta hai aur akeli jhandi `z` 1 print karti hai, jahan dono jawab 0 hain. Samples ise kabhi nahi dikhate, kyunki un me se kisi me 1 jhandi ya barabar sire nahi. Har submit se pehle har loop ka pehla aur aakhri index check karo, aur program ko `n = 1` par aur aisi line par chalao jiske pehle aur aakhri characters barabar hon.

Related problems: is chapter ka `vowel-run-tally`, jo bhi runs par chalta hai, aur archetypes chapter ka `alternating-string-make`, jo bina barabar padosiyon wali line shuru se banata hai.

Interview follow-ups:

- **Agar line circle ho, to pehli aur aakhri jhandi padosi hon?** String ko ghumao taaki wo run ki seema par shuru ho; tab end ke paar lipta run phir se 1 run hai, aur `L div 2` ka wahi sum chalta hai. Agar har jhandi ka rang same hai, to koi run seema nahi; tab `n ≥ 2` ke liye jawab `(n + 1) div 2` hai, kyunki odd circle ki aakhri jhandi pehli ko bhi chhooti hai.
- **Agar sirf 2 rang hon?** Tab line ko `abab...` ya `baba...` banna hoga. Dono patterns ke khilaaf mismatches gino aur chhota lo.
- **Agar Sameer ko 1 rangi hui line bhi print karni ho?** Wahi walk use karo, lekin asli letter chuno: `a`, `b`, `c` me se pehla jo `s[i - 1]` se aur `s[i + 1]` se (agar ho) alag ho.
- **Agar jhandi `i` rangne me `c_i` rupaye lagein?** Run ke andar sasta jhandiyon ka set bhi har takraav todna chahiye; ye run par ek chhota dynamic programme ban jaata hai, hamare `brute.py` wale 1 jaisa.

**Revision card:** jawab = barabar jhandiyon ke runs par `L div 2` ka sum. Alag jodiyan lower bound prove karti hain; har 2nd jhandi ko khaali rang se rangna wahan pahunchta hai. `i = 1` se chalo, `s[i] == s[i - 1]` par rango. `n = 1` 0 print karta hai, aur pehli aur aakhri jhandi padosi nahi.

**Jo bhi loop baayen dekhta hai `i = 1` se shuru hona chahiye: submit se pehle `n = 1` aur barabar sire test karo.**
