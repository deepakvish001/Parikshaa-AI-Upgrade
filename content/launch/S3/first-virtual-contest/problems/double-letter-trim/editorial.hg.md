## Samasya

**`t` maalaayein hain. Har ek `n` lowercase letters ki string `s` hai jo circle me bandhi hai, to aakhri letter pehle ko chhoota hai. Sabse kam letters hatao taaki bache circle ke koi 2 padosi letters barabar na hon, aur wo ginti print karo. Akela 1 letter hamesha theek hai.**

```
Input:
4
7
aabbbca
5
abcde
6
abccba
8
ppqqqqrp

Output:
4
0
2
5
```

`aabbbca` me aakhri `a` pehle `a` ko chhoota hai, to circle me 3 `a`s ka block, 3 `b`s ka block aur akela `c` hai. Har block ka 1 phool rakhne se `abc` bachta hai: 4 hate. `abcde` pehle se theek hai. `abccba` me 2 `c`s takraate hain, aur gaanth ke paar 2 `a`s bhi: 2 hate. `ppqqqqrp` me 3 `p`s gaanth ke paar 1 block hain: 2 + 3 = 5 hate.

## Samasya samjho

**Statement padhna.** Ye A2 hai: A1 se thoda mushkil, phir bhi 10 minute ki problem. Iska khatra 1 shabd hai jise padhte hue chhod dena aasaan hai: **circle**. 4 phrases sab tay karte hain: **tied in a circle**, **fewest letters removed**, **neighbours of the circle that is left**, aur **1 flower alone is fine**.

Kahaani: Madurai ke Meenakshi mandir ke paas ek phoolwala shaam ki puja ke liye maalaayein baandhta hai. Har phool ka ek rang hai, jo letter se likha hai. Pujari nahi chahte ki ek hi rang ke 2 phool saath-saath hon, kyunki wo 1 bade dhabbe jaise dikhte hain. Phoolwala phool nikaal kar maala phir se baandh sakta hai. Kahaani ke bina: circular string me sabse kam letters delete karo taaki koi 2 cyclic padosi barabar na hon.

Phrases, 1-1 karke:

- **"Tied in a circle".** Letter `n` aur letter 1 padosi hain. Maala `aba` me takraav hai: aakhri `a` pehle `a` ko chhoota hai.
- **"Fewest letters removed".** Hum ginti print karte hain, maala nahi. Koi bhi letter hataya ja sakta hai, sirf takraav ke padosi nahi.
- **"Neighbours of the circle that is left".** Hataane ke baad maala phir bandhti hai. Door khade 2 phool padosi ban sakte hain.
- **"1 flower alone is fine".** 1 rang ki maala, jaise `aaaa`, 1 phool rakhti hai: jawab 3, 4 nahi. 2 phool bache to wo ek doosre ke padosi hain, to alag hone chahiye.
- **`t` maalaayein, sum of `n` ≤ 2·10^5.** Har maala O(`n`), aur 1 maala se agli me kuch nahi jaana chahiye.

Chalo `aabbbca` ke blocks haath se dekhte hain. **Block** circle me saath khade barabar letters ka sabse bada group hai.

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| letter | a | a | b | b | b | c | a |
| block | 1 | 1 | 2 | 2 | 2 | 3 | 1 |

Position 7 block 1 ka hai, kyunki wo gaanth ke paar position 1 ko chhoota hai. To 3 blocks hain, aur jawab 7 − 3 = 4 hoga.

Galat solutions ke peeche ki galat padhaai:

- Maala ko seedhi string padhna, to gaanth gaayab.
- 2 siron ko tab bhi jodna jab poori maala 1 block ho, jisse har phool hat jaata hai.
- Sach me phool 1-1 karke delete karna aur shuru se phir dhoondhna.

> **Note:** Jab statement "circle", "ring" ya "aakhri pehle ke paas hai" kahe, to wo pair samples ke bagal me likh lo. Phir har sample check karo: kya pair `s_n, s_1` jawab badalta hai? Yahan 4 me se 3 samples me badalta hai.

Hal ka dhaancha:

```
read t -> for each garland: read n and s -> count blocks in the circle -> print n - blocks
```

## Hal tak pahuncho

> **Note:** Set A, problem A2. Suggested time: 10 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho. Agar A1 me plan se zyaada time laga, to A2 par time waapas jeeto: blocks dikh jaayein to idea 1 line ka hai.

**Daava: jawab `n` minus circle ke blocks ki ginti hai.** Hum 2 cheezein saabit karte hain: isse behtar nahi ho sakta, aur ye mil sakta hai.

**1 block ke 2 phool nahi rakh sakte.** Koi block lo aur maan lo uske 2 phool bachte hain. Is block ke aise 2 bache phool dekho jinke beech, block ke andar chalte hue, block ka koi aur bacha phool nahi. Unke beech ka har phool usi block ka hai, to uska rang wahi hai, aur wo hata diya gaya. To phir se baandhne ke baad ye 2 phool ek hi rang ke padosi hain: takraav. To har block zyaada se zyaada 1 phool rakhta hai, aur `L` length ka block kam se kam `L − 1` phool khota hai. Saare blocks jodo: kam se kam `n − blocks` hatane padte hain.

**Hum `n − blocks` tak pahunch sakte hain.** Har block ka theek 1 phool rakho. Circle me ghoomte hue bache phool block 1, block 2, block 3 aur aage se aate hain, aur ek ke baad ek aane wale 2 blocks ke rang alag hain, warna wo 1 block hote. Isme aakhri block aur pehla block bhi aate hain, jo circle me ek ke baad ek hain. To koi takraav nahi bachta. Agar sirf 1 block hai, to 1 phool bachta hai, aur wo allowed hai.

To poori problem hai: **circle ke blocks gino.**

**Example 1:** `aabbbca` → 4.

**Kyun ye example?** Sire `a` aur `a` gaanth ke paar 1 block hain. Seedhi padhaai 4 blocks dekhti hai (`aa`, `bbb`, `c`, `a`) aur 3 print karti hai. Circle me 3 blocks hain, to jawab 7 − 3 = 4 hai.

**Example 2:** `abcde` → 0.

**Kyun ye example?** Har phool apne dono padosiyon se alag hai, gaanth ke paar `e` aur `a` bhi. 5 blocks, 5 − 5 = 0.

**Example 3:** `aaaa` → 3.

**Kyun ye example?** Poori maala 1 block hai. Hum 1 phool rakhte hain aur 3 hataate hain. Jo program yahan "2 sire jodta hai" wo 0 blocks ginega aur 4 print karega, jaise koi phool bach hi nahi sakta.

**Example 4:** `ab` → 0.

**Kyun ye example?** 2 ke circle me 2 phool ek doosre ko dono taraf se chhoote hain. Wo alag hain, to kuch nahi hatta. Sire alag letters hain, to koi jodna nahi hota: 2 blocks.

Circle ke blocks kaise ginein? Pehle seedhi string ke blocks gino: 1, plus har position `i` ke liye 1 jahan `s_i` `s_{i−1}` se alag hai. Seedhe blocks hi circle ke blocks hain, 1 exception ke saath: aakhri seedha block aur pehla seedha block gaanth ke paar chhoote hain. Agar unka rang ek hai, aur wo ek hi block nahi, to circle me wo 1 block hain. "Ek hi block nahi" ka matlab seedhi ginti 1 se zyaada hai.

```
straight = 1 + number of i in 2..n with s[i] != s[i-1]
blocks = straight - 1   if straight > 1 and s[1] == s[n]
blocks = straight       otherwise
answer = n - blocks
```

Edge cases, kisi bhi code se pehle:

- `n = 1`: 1 block, jawab 0.
- 1 rang, koi bhi `n`: 1 block, jawab `n − 1`.
- 1 rang ke 2 phool, `aa`: jawab 1.
- Pehla aur aakhri letter barabar, 1 se zyaada block: 1 ghatao.

### Brute force

Rakhne wale phoolon ka har set try karo. `n` phoolon ke liye 2^`n` sets hain. Har non-empty set ke liye phool unke order me rakho aur circle check karo: 1 phool theek hai; warna har bacha phool agle se alag hona chahiye, aur aakhri pehle se. Jawab `n` minus sabse bada achcha set hai.

```
best = 0
for every non-empty subset K of positions:
    kept = letters of K in order
    if len(kept) == 1 or every kept[i] != kept[(i+1) mod len]:
        best = max(best, len(kept))
answer = n - best
```

Ye khud statement ko check karta hai aur kisi proof ki zaroorat nahi, isiliye hum ise formula test karne ke liye use karte hain. Par `n` ≈ 20 ke aage 2^`n` bekaar hai.

### Optimal

Upar wala formula, 1 pass me. Wo jagahein gino jahan letter pichhle 1 se alag hai, 1 jodo, aur gaanth theek karo.

```
runs = 1
for i = 1 .. n-1:            (0-based)
    if s[i] != s[i-1]: runs = runs + 1
if runs > 1 and s[0] == s[n-1]: runs = runs - 1
print n - runs
```

`abccba` par: seedhe blocks `a`, `b`, `cc`, `b`, `a` se `runs` = 5. Dono sire `a` hain aur `runs` > 1, to `runs` = 4. Jawab 6 − 4 = 2: 1 `c` aur 1 `a` hatao.

`ppqqqqrp` par: seedhe blocks `pp`, `qqqq`, `r`, `p` se 4. Sire milte hain, to 3 blocks. Jawab 8 − 3 = 5.

**Galat mod 1: seedhi line.** Bahut log is task ka seedha version ratke baithe hain: "jawab un `i` ki ginti hai jahan `s_i = s_{i−1}`". Yahan use karo aur gaanth gaayab ho jaati hai. **Lekin ye galat jawab deta hai!** `aabbbca` par ye positions 1 aur 2 ka pair ginta hai, aur `bbb` me 2 pairs: 3. Maala me 1 aur takraav hai, position 7 ka `a` position 1 ke `a` ke paas, to jawab 4 hai. Ye sample 1 ki 4 me se 3 maalaon par fail hota hai.

**Galat mod 2: hamesha sire jodo.** Galat mod 1 theek karne ke baad bina kisi aur shart ke "agar pehla aur aakhri letter barabar hai, to 1 block ghatao" likhna lubhaata hai. `aaaa` ke liye seedhi ginti 1 hai, sire milte hain, aur ginti 0 ho jaati hai. Program 4 − 0 = 4 print karta hai: har phool hata deta hai. Par akela 1 phool theek hai, to jawab 3 hai. Ye bug khatarnaak hai kyunki samples me 1 rang ki maala nahi, to sab pass ho jaate hain. Humare hidden tests me saikdon 1 rang ki maalaayein hain, `n = 1` samet, jahan ye code 0 ki jagah 1 print karta hai.

**Galat mod 3: sach me phool hatao.** Ek aur natural plan kahaani ko follow karta hai: 2 barabar padosi dhoondho, 1 phool nikaalo, aur shuru se phir dhoondho. Ye sahi number deta hai, kyunki takraav ka 1 phool hatana kabhi nuksaan nahi karta. Par har hatana baaki string ko khiskata hai, aur har nayi khoj maala ke achche hisse par phir chalti hai. Jo maala 10^5 phoolon tak `abab...ab` se shuru ho aur 10^5 barabar letters par khatam ho, us par ye lagbhag 10^10 steps hain. Humne naapa: 1 second se kaafi zyaada.

**Ek aur sahi tareeka.** Wo positions `i` gino jahan `s_i` circle ke agle letter `s_{(i+1) mod n}` ke barabar hai. `L` length ke har block ke andar aise `L − 1` pairs hain, to ginti `n − blocks` hai, yaani jawab, jab bhi kam se kam 2 blocks hon. 1 block ke saath ginti `n` hai, kyunki gaanth wala pair bhi barabar hai, aur tumhe uski jagah `n − 1` print karna hai. To is tareeke me bhi wahi special case hai, bas alag jagah. Jo bhi tareeka chuno, submit se pehle type karne wala test 1 rang ki maala hai.

> **Note:** "General case" ke liye saabit formula me aksar 1 shape hoti hai jahan uske hisse overlap karte hain: yahan pehla block aur aakhri block ek hi block hain. Har baar jab tum 2 cheezein merge, join ya subtract karo, poochho "agar unme se sirf 1 ho to?".

**C++.** `cin >> n >> s` se padho. Gaanth ke liye `s[0] == s[n - 1]` use karo; `n = 1` ke liye ye letter ko khud se compare karta hai, isiliye `runs > 1` check tumhari soch me pehle aana chahiye, chahe yahan `&&` ka order farak na daale. Har number `int` me fit hota hai. Jawab 1 `string` me jama karo.

**Java.** `next().toCharArray()` ek `char[]` deta hai; `==` se compare karo, jo `char` ke liye sahi hai. Agar `String` rakho, to `s.charAt(i)` use karo; 1-letter `String`s ko kabhi `==` se compare mat karo. `BufferedReader` aur 1 `StringBuilder` use karo.

**Python.** Saare tokens `sys.stdin.buffer.read().split()` se padho. Gaanth test karne ka saaf tareeka `s[0] == s[-1]` hai. 2·10^5 letters par loop kaafi tez hai; loop ke andar strings slice aur join karne ki zaroorat nahi, wo sirf time khaata hai.

## Code likho

Type karne se pehle check karo:

- Kya har maala ke liye `runs` 1 se shuru hota hai?
- Kya gaanth sirf `runs > 1` hone par handle hoti hai?
- Kya `n = 1` 0 deta hai, aur `aaaa` 3?
- Kya jawab `n - runs` hai, `runs` nahi?

[[code-tabs]]

Saare 5 versions wahi 3 kaam karte hain. Wo 1 loop me seedhe blocks ginte hain. Jab dono ka letter ek ho aur 1 se zyaada block ho, to aakhri block ko pehle se jodte hain. Wo `n` minus blocks ki ginti print karte hain. Output 1 string me banta hai aur ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `xyzx`, phir `kkkmn`.

[[visual:garland-dry-run]]

`xyzx` me loop `y`, `z` aur aakhri `x` par naya block paata hai: `runs` = 4. Dono sire `x` hain, to aakhri block pehle se judta hai: `runs` = 3, aur jawab 4 − 3 = 1 hai. `kkkmn` me naye blocks `m` aur `n` par shuru hote hain: `runs` = 3. Sire `k` aur `n` hain, alag, to koi jodna nahi. Jawab 5 − 3 = 2 hai.

Edge cases haath se:

- `q` (`n = 1`): `runs` = 1, koi jodna nahi, jawab 0.
- `aaaa`: `runs` = 1, jodna nahi kyunki `runs > 1` fail hota hai, jawab 3.
- `aa`: `runs` = 1, jawab 1: 1 rang ke 2 phool chhoote hain, 1 jaana chahiye.
- `abab`: `runs` = 4, sire alag, jawab 0.
- `aba`: `runs` = 3, sire milte hain, `runs` = 2, jawab 1.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests sirf 1 se 3 rang use karte hain, to blocks, milte sire aur 1 rang ki maalaayein aam hain. Humara solution saare 300 inputs par match hua. Seedhi line wala version lagbhag ek tihaai par alag tha; "hamesha jodo" wala zyaadatar par, har baar 1 rang ki maala ki wajah se.

> **Note:** Stress generator ko bahut kam letters use karne do. 26 letters ke saath random maala me lagbhag kabhi 1 rang nahi hota, aur galat mod 2 ka bug hazaaron random tests jhel jaata hai.

**Time complexity:** har maala O(`n`), kul O(sum of `n`): letters par 1 pass.

**Space complexity:** string ke liye O(`n`), uske alaava O(1).

Dilchasp baatein:

- **Asli cheezein blocks hain.** Har block theek 1 phool rakhta hai; baaki sab usi se nikalta hai.
- **Circle ek line plus 1 pair hai.** Seedha version hal karo, phir poochho ki pair `s_n, s_1` kya badalta hai.
- **Special case wahan chhupta hai jahan 2 cheezein 1 ban jaati hain.** Pehle aur aakhri block ko jodna theek tab galat hai jab wo pehle se ek hi block hon.

Humne kaise test kiya:

- Brute force chhoti maalaon par rakhe phoolon ka har set try karta hai.
- Barabar siron wali maalaayein seedhi line wali padhaai pakadti hain.
- Saikdon 1 rang ki maalaayein, `n = 1` samet, "hamesha jodo" pakadti hain.
- `abab...` ke baad 10^5 barabar letters wali 1 maala erase loop pakadti hai.
- 10^4 tak chhoti maalaayein har maala ka reset aur I/O speed check karti hain.

Aam galtiyan:

- Aakhri aur pehle phool ke beech ki gaanth bhoolna.
- Sirf 1 block wali maala ke sire jodna.
- `n` minus blocks ki jagah blocks ki ginti print karna.
- Loop ke andar string se characters delete karna.

Live contest me yahan penalty dilane wali sabse sambhavit galti galat mod 2 hai: tum gaanth theek karte ho, samples pass hote hain, aur `aaaa` ya akele phool wala hidden test wrong answer deta hai. Submit se pehle `1`, `1`, `a` type karo aur 0 expect karo; isme 20 seconds lagte hain.

Is chapter ki related problems: `ticket-lead-changes` (ek aur single walk jahan padosi ginti tay karte hain) aur `run-length-check` (string me barabar letters ke blocks).

Interview follow-ups:

- **Agar bachi maala print karni ho?** Har seedhe block ka pehla phool rakho. Agar sire jude the, to aakhri rakha phool hatao. Agar sirf 1 block hai, to 1 phool rakho.
- **Agar phool hataane ki jagah uska rang badla ja sake?** Tab line me `L` length ke block ko `L / 2` rang-badlaav (neeche round) chahiye, aur circle me phir gaanth aur 1 rang ki maala ka dhyaan rakhna hai. Ye alag ginti hai, aur usi "blocks" wali soch ki achchi practice.
- **Agar maala bandhi na ho, seedhi string ki tarah latki ho?** Gaanth wala step hata do: jawab `n` minus seedhe blocks hai, jo un `i` ki ginti ke barabar hai jahan `s_i = s_{i−1}`.
- **Agar line me koi 3 phool ek rang ke na ho sakein?** Tab har block 2 tak phool rakh sakta hai, aur jawab circle ke blocks par `max(0, L − 2)` ka sum hai. Formula par bharosa karne se pehle 1 rang ki maala phir wo special case hai jise haath se check karna hai.

**Revision card:** jawab = `n` − circle ke blocks. Seedhe blocks gino (1 + `s_i != s_{i−1}` ki ginti); agar 1 se zyaada block hai aur `s_1 = s_n`, to 1 ghatao. Jaal: seedhi line (gaanth bhoolti hai), 1 rang ki maala ke sire jodna (`aaaa` ko 3 dena chahiye, `n = 1` ko 0), aur loop me sach me letters erase karna (O(`n^2`)).

**Letters nahi, blocks dekho: har block 1 phool rakhta hai, aur gaanth aakhri block ko pehle se tabhi jodti hai jab wo 2 alag blocks hon.**
