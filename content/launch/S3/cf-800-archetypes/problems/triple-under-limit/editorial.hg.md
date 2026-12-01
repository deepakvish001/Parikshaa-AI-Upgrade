## Samasya

**`n` diya hai, poore numbers ke wo triples `1 ≤ a ≤ b ≤ c ≤ n` gino jo aise triangle ki sides hain jiska koi angle 90 degrees se upar nahi.**

```
Input:
4

Output:
11
```

`n = 4` ke liye achche triples (1, 1, 1), (1, 2, 2), (2, 2, 2), (1, 3, 3), (2, 3, 3), (3, 3, 3), (1, 4, 4), (2, 4, 4), (3, 4, 4), (4, 4, 4) aur (3, 3, 4) hain. Ye 11 hain. (2, 3, 4) jaisa triple triangle to hai, lekin side 4 ke saamne ka angle 90 degrees se chauda hai, to wo nahi ginta.

## Samasya samjho

Kahani: Lakshmi Thrissur me carpenter hai. Wo shelves ke liye triangle wale corner brackets 3 rods se banati hai jinki lengths poore numbers hain, har ek zyaada se zyaada `n` centimetre. Bracket ko deewar ke kone me seedha baithna hai, to uska koi angle right angle se chauda nahi ho sakta; khud right angle theek hai. Do brackets ek hi hain agar wo wahi 3 lengths use karein, kisi bhi order me. Wo kitne alag brackets bana sakti hai?

**Pehla sawaal jo poochna hai.** Ye chapter aasaan problems ko kuch families me baantta hai. Ye **chhota brute force** family ki hai. Wahan pehla sawaal hai: *candidates kitne hain, aur kya hum har ek check kar sakte hain?* Yahan candidate ek triple `a ≤ b ≤ c` hai jisme `c ≤ n` aur `n ≤ 200`. Ye zyaada se zyaada lagbhag 200^3 / 6 ≈ 1.35 million triples hain. Computer 1.35 million triples kuch milliseconds me check kar leta hai. To pehle sawaal ka jawab hai "haan, sab check karo", aur asli kaam sirf check ko sahi likhna hai.

Input aur output, sawaalon ki shakal me:

- **Input kya hai?** 1 number `n`, 1 se 200 tak.
- **Print kya karna hai?** 1 number: kitne triples achche hain.
- **Kya barabar sides ginti hain?** Haan. (2, 2, 2) aur (1, 3, 3) achche triples hain.
- **Kya order maayne rakhta hai?** Nahi. 3 lengths ke har set ko hum ek baar ginte hain, isiliye use `a ≤ b ≤ c` likhte hain.
- **Kya right angle allowed hai?** Haan: "koi angle 90 degrees se **upar** nahi". (3, 4, 5) ginta hai.

> **Note:** "90 se upar" aur "kam se kam 90" alag problems hain. Statement ka comparison wala shabd do baar padho, aur wo sabse chhota case dhoondho jahan ye farak daalta hai. Yahan wo (3, 4, 5) hai, poori sides wala pehla right-angled triangle.

Solution ki shakal:

```
read n -> for every triple a <= b <= c <= n: check it -> print the count
```

## Hal tak pahuncho

**Check.** Ginne se pehle humein 1 triple ka saaf test chahiye.

Triangle ki sabse lambi side sabse chaude angle ke saamne hoti hai. `a ≤ b ≤ c` ke saath sabse chauda angle wo hai jo `c` ke saamne hai. Law of cosines se `c^2 = a^2 + b^2 - 2ab·cos(C)`, jahan `C` wo angle hai. Angle `C` zyaada se zyaada 90 degrees theek tab hai jab `cos(C) ≥ 0`, yani jab `c^2 ≤ a^2 + b^2`. To:

**Jis triple `a ≤ b ≤ c` ka koi angle 90 degrees se upar nahi, wo `a^2 + b^2 ≥ c^2` maanta hai.**

"Kya ye triangle hai bhi?" ka kya? Normally hum `a + b > c` bhi check karte. Lekin zaroorat nahi. Agar `a^2 + b^2 ≥ c^2`, to `(a + b)^2 = a^2 + b^2 + 2ab > a^2 + b^2 ≥ c^2`, kyunki `2ab > 0`. To `a + b > c` pehle se sach hai. Baaki 2 triangle rules, `a + c > b` aur `b + c > a`, waise bhi sach hain kyunki `c` sabse lambi side hai. To **1 check kaafi hai**: `a^2 + b^2 ≥ c^2`.

**Chhote cases haath se.** Chalo chhote `n` ke liye ginte hain, har baar wo triples jodte hue jinki sabse lambi side `c = n` hai.

- `n = 1`: (1, 1, 1). Ginti 1.
- `n = 2`, `c = 2` wale naye triples: (1, 2, 2) aur (2, 2, 2) chalte hain; (1, 1, 2) fail, kyunki 1 + 1 < 4. Ginti 3.
- `n = 3`, `c = 3`: (1, 3, 3), (2, 3, 3), (3, 3, 3) chalte hain. (2, 2, 3): 4 + 4 = 8 < 9, fail. (1, 2, 3), (1, 1, 3) bhi fail. Ginti 6.
- `n = 4`, `c = 4`: (1, 4, 4), (2, 4, 4), (3, 4, 4), (4, 4, 4) chalte hain, aur (3, 3, 4): 9 + 9 = 18 ≥ 16, chalta hai. (2, 3, 4): 4 + 9 = 13 < 16, fail. Ginti 11.
- `n = 5`, `c = 5`: 5 triples (a, 5, 5); (4, 4, 5): 32 ≥ 25; (3, 4, 5): 9 + 16 = 25, theek 25, chalta hai; (2, 4, 5): 20 < 25, fail; (3, 3, 5): 18 < 25, fail. Ye 7 naye hain. Ginti 18.

Gintiyan 1, 3, 6, 11, 18 hain.

**Lalchaane wale andaaze.** 1, 3, 6 dekho. Ye triangular numbers `n(n + 1) / 2` hain. Ab 1, 3, 6, 11 dekho: differences 2, 3, 5 hain, aur har difference pichhle 2 ka jod lagta hai, Fibonacci ki tarah. Dono andaaze table ke kuch hisse par fit hote hain. **Lekin ye galat jawab deta hai!** Triangular andaaza `n = 4` ke liye 10 kehta hai, aur asli ginti 11 hai. Fibonacci andaaza `n = 5` ke liye 11 + 8 = 19 kehta hai, aur asli ginti 18 hai. Kisi bhi andaaze ke saath koi wajah nahi aati, aur isiliye wo toot-te hain. Triangular numbers sirf `b = c` wale triples ginte hain: wo hamesha chalte hain, kyunki `a^2 + c^2 ≥ c^2`. Lekin doosre triples bhi chalte hain, jaise (3, 3, 4).

Yahi wo galatfehmi hai jiske baare me chapter chetaata hai: pehli values par fit hone wala pattern jawab nahi hai. Yahan andaaza lagane ki zaroorat hi nahi, kyunki limit itni chhoti hai ki theek-theek gin sakte hain.

**Example 1:** `n = 4` → 11.

**Kyun ye example?** Ye pehla `n` hai jahan `b < c` wala triple ginta hai, (3, 3, 4), to ye triangular andaaza todta hai.

**Example 2:** `n = 5` → 18.

**Kyun ye example?** Isme (3, 4, 5) hai, theek ek right angle. Jo program `≥` ki jagah `>` use kare, wo yahan 17 print karta hai. Ye Fibonacci andaaza bhi todta hai.

**Example 3:** `n = 1` → 1.

**Kyun ye example?** Sabse chhota input. Akela triple (1, 1, 1) hai, ek equilateral triangle, aur wo ginta hai.

**Example 4:** `n = 200` → 301998.

**Kyun ye example?** Ye sabse bada input hai, aur wo wajah ki hum 3 nested loops use kar sakte hain: lagbhag 1.35 million triples, milliseconds me check.

### Brute force

Sabse saavdhaan version bina kisi shortcut ke sab check karta hai: har triple `a ≤ b ≤ c` ke liye saare 3 triangle rules aur law of cosines se saare 3 angles check karo.

```
count = 0
for a = 1 .. n:
  for b = a .. n:
    for c = b .. n:
      triangle = a + b > c and a + c > b and b + c > a
      angles   = c*c <= a*a + b*b and b*b <= a*a + c*c and a*a <= b*b + c*c
      if triangle and angles: count = count + 1
```

Ye seedha sahi hai. Ye hamara checker hai. `n ≤ 200` ke liye ye pehle se kaafi tez hai, lekin jahan 1 check kaafi hai wahan ye 6 checks karta hai.

### Optimal

Humne jo 2 facts prove kiye unhe use karo: `a ≤ b ≤ c` ke saath sirf `c` ke saamne wala angle 90 degrees paar kar sakta hai, aur `a^2 + b^2 ≥ c^2` pehle se triangle bana deta hai.

```
count = 0
for c = 1 .. n:
  for b = 1 .. c:
    for a = 1 .. b:
      if a*a + b*b >= c*c: count = count + 1
print count
```

**Yahan O(n^3) theek kyun hai?** `a ≤ b ≤ c ≤ n` wale triples ki ginti `n(n + 1)(n + 2) / 6` hai. `n = 200` ke liye ye 200 · 201 · 202 / 6 = 1353400 hai. Har check 3 multiplications aur 1 comparison hai. Ek moota rule kehta hai ki C++ program ek second me lagbhag 10^8 simple steps karta hai, to 1.35 · 10^6 steps lagbhag 1 / 70 second lete hain. Python bhi, lagbhag 50 guna dheema, limit ke kaafi andar khatam karta hai. Chhota-brute tark 1 line me yahi hai: candidates gino, 1 check ke kharche se guna karo, aur 10^8 se compare karo.

Kya yahi loop `n = 2000` jhel lega? Tab lagbhag 1.3 · 10^9 triples hain. 1 second ke liye ye bahut zyaada hai. To limit 200 sanyog nahi: use isliye chuna gaya ki triple loop paas ho.

Chalo `n = 3` chalate hain. `c = 1`: `b = 1`, `a = 1`: 1 + 1 ≥ 1, ginti 1. `c = 2`: `b = 1`, `a = 1`: 2 < 4, nahi. `b = 2`, `a = 1`: 1 + 4 ≥ 4, ginti 2. `a = 2`: 8 ≥ 4, ginti 3. `c = 3`: `b = 1`: 2 < 9, nahi. `b = 2`: `a = 1`: 5 < 9; `a = 2`: 8 < 9, nahi. `b = 3`: `a = 1`: 10 ≥ 9, ginti 4; `a = 2`: 13 ≥ 9, ginti 5; `a = 3`: 18 ≥ 9, ginti 6. Jawab 6 hai, hamari table jaisa.

**Squares kyun, angles kyun nahi?** Tum angle ko `acos` se nikaal kar 90 degrees se compare kar sakte ho. Mat karo. `acos` floating-point numbers par kaam karta hai, aur (3, 4, 5) jaisa right angle 90.00000000001 ya 89.99999999999 nikal sakta hai. Tab jawab rounding par depend karta hai. Squares ke saath sab poore numbers me rehta hai: 9 + 16 = 25 exact hai, aur `>=` right angle ka faisla bina kisi shak ke karta hai. Jab bhi geometry ka check poore numbers me likha ja sake, use waise hi likho.

**Jawab ke size par ek sanity check.** `n = 200` ke liye `a ≤ b ≤ c` wale 1353400 triples hain. Unme se 681750 hi triangle hain, lagbhag aadhe. Triangles me se 301998 ka koi angle 90 degrees se upar nahi, lagbhag 44%. To moote taur par 5 me se 1 triple achcha hai. Agar tumhara program 1353400 se bada number, ya 20100 jaisa chhota number print kare, to tumhe turant pata chal jaayega ki kuch gadbad hai, brute force ke bina bhi. Jawab par bharosa karne se pehle uske size ka andaaza lagana ek sasti aadat hai jo bahut bugs pakadti hai.

**`c` ki 1 value ke liye loops asal me kya karte hain.** `c = 5` fix karo. Loop `b = 1, 2, 3, 4, 5` try karta hai aur, har `b` ke liye, `b` tak har `a`. `b = 1, 2, 3` ke liye koi `a` nahi chalta, kyunki `a = b` bhi zyaada se zyaada 9 + 9 = 18 < 25 deta hai. `b = 4` ke liye `a = 3` aur `a = 4` chalte hain. `b = 5` ke liye `a` ki saari 5 values chalti hain. To `c = 5` 7 jodta hai, jo hamari table se match karta hai. Dhyaan do ki fixed `b` ke liye, jaise hi `a` ki 1 value chale, har badi `a` bhi chalti hai. Follow-ups wale tez tareeke ka idea yahi hai.

**Galat mod 1: triangular closed form.** `n(n + 1) / 2` print karna `n = 1, 2, 3` se match karta hai aur O(1) hai. Ye `n = 4` se fail hota hai, aur farak tezi se badhta hai: `n = 200` ke liye ye 301998 ki jagah 20100 print karta hai.

**Galat mod 2: Fibonacci differences.** Ye `n = 1` se `4` tak match karta hai, to dono samples paas karta hai. Ye `n = 5` se fail hota hai, aur `n = 200` ke liye 43 digits ka number print karta hai, kyunki Fibonacci numbers exponentially badhte hain jabki asli ginti `n^3` ki tarah badhti hai.

**Galat mod 3: `≥` ki jagah `>`.** `a*a + b*b > c*c` likhna sirf wo triangles ginta hai jinka har angle 90 degrees se neeche hai. Ye har right-angled triangle phenk deta hai: (3, 4, 5), (6, 8, 10), (5, 12, 13), aur aise hi. 4 tak ki sides me koi right triangle nahi, to ye dono samples paas karta hai. Ye pehli baar `n = 5` par fail hota hai.

> **Note:** Andaaze se nikala closed form ab bhi andaaza hai. Jab limits theek-theek ginne dein, to theek-theek gino, aur un exact gintiyon se har us formula ko test karo jo tum baad me dhoondhna chahte ho.

**C++.** `a*a + b*b` zyaada se zyaada 2 · 200^2 = 80000 hai, to `int` safe hai. Ginti zyaada se zyaada 1353400 hai, jo bhi `int` me fit hoti hai, lekin `long long` ka koi kharcha nahi. Seedha `cin >> n` use karo; sirf 1 number hai.

**Java.** Wahi: sides ke liye `int`, safe rehne ke liye ginti ke liye `long`. 1 line `BufferedReader` se padho. JIT loop ko jaldi compile kar deta hai; 1.35 million steps kuch nahi.

**Python.** `n = 200` ke liye triple loop 1.35 million baar chalta hai. Isme 1 second se kaafi kam lagta hai, 3-second limit ke andar. Agar aur tez chahiye, to `c*c` har `c` ke liye ek baar nikalo.

## Code likho

Type karne se pehle check karo:

- Kya loops `a ≤ b ≤ c` dete hain, taaki lengths ka har set ek baar gine?
- Kya check `a*a + b*b >= c*c` hai, `>=` ke saath?
- Kya `c` `n` tak, inclusive, jaata hai?
- Kya `n = 1` ke liye (1, 1, 1) gina jaata hai?

[[code-tabs]]

Saare 5 versions `c` ko 1 se `n` tak, `b` ko 1 se `c` tak, aur `a` ko 1 se `b` tak chalate hain. Har triple tab gina jaata hai jab `a*a + b*b >= c*c`. Ginti aakhir me ek baar print hoti hai.

## Jaancho aur seekho

Chalo Python version ko sample 2, `n = 3`, par dekhte hain.

[[visual:triples-dry-run]]

Counter (1, 1, 1) par badhta hai, phir (1, 2, 2) aur (2, 2, 2) par, phir (1, 3, 3), (2, 3, 3) aur (3, 3, 3) par. Triples (1, 1, 2), (1, 1, 3), (1, 2, 3) aur (2, 2, 3) check me fail hote hain, to wo kabhi frames ki tarah nahi dikhte. Jawab 6 hai.

Edge cases haath se:

- `n = 1`: 1, akela triple (1, 1, 1).
- `n = 2`: 3. Triple (1, 1, 2) triangle bhi nahi, kyunki 1 + 1 = 2, aur check use reject karta hai kyunki 1 + 1 < 4.
- `n = 4`: 11, pehla `n` jisme triple (3, 3, 4) hai jahan `b < c`.
- `n = 5`: 18, pehla right angle (3, 4, 5).
- `n = 10`: right triangle (6, 8, 10) pehli baar aata hai, aur use ginna hi hai.
- `n = 200`: 301998, sabse bada jawab.

Phir brute force ke against saare 200 inputs ka check:

```
for n in $(seq 1 200); do
  echo $n > t.in
  a=$(python3 brute.py < t.in); b=$(python3 reference.py < t.in)
  [ "$a" = "$b" ] || echo "differ at n = $n"
done
```

Sirf 200 mumkin inputs hain, to hum har ek check kar sakte hain. Sab match karte hain. `>` version `n = 5` se alag hai, Fibonacci version `n = 5` se, aur triangular formula `n = 4` se.

> **Note:** Jab problem ke mumkin inputs bahut kam hon, to sab test karo. Yahan brute force ke 200 runs program ko har us input ke liye sahi prove kar dete hain jo use kabhi mil sakta hai.

**Time complexity:** O(`n^3`): `n = 200` ke liye `n(n + 1)(n + 2) / 6` ≈ 1.35 · 10^6 checks.

**Space complexity:** O(1).

Dilchasp baatein:

- **Pehle sort, phir 1 check.** Triple ko `a ≤ b ≤ c` likhna batata hai ki sabse chauda angle kaun sa hai, aur phir `a^2 + b^2 ≥ c^2` hi poora rule hai.
- **Triangle rule muft me milta hai.** `a^2 + b^2 ≥ c^2`, `a + b > c` ko majboor karta hai, ek chhota proof jo ek check aur ek bug bachata hai.
- **Chhoti limits formulas ki jagah leti hain.** "Triples gino" wali bahut problems ka koi chaalaak formula hota hai. `n ≤ 200` ke saath tumhe uski zaroorat nahi; tumhe sahi loop chahiye.
- **Kam inputs, poora proof.** Sirf 200 mumkin inputs ke saath, har ek par brute force chalana poora check hai. Ye kam hota hai, aur jab bhi ho, dhyaan dene laayak hai.

Humne kaise test kiya:

- Saare 6 checks wala brute force saare 200 inputs par chala.
- `n = 4` triangular formula pakadta hai.
- `n = 5` aur `n = 10`, `≥` ki jagah `>` pakadte hain.
- `n = 5` Fibonacci differences pakadta hai.
- `n = 200` time aur sabse badi ginti check karta hai.

Aam galtiyan:

- `n ≤ 4` se formula ka andaaza lagana.
- `>` use karke right triangles kho dena.
- (1, 2, 2) aur (2, 1, 2) ko alag triples ginna.
- (1, 1, 1) jaise equilateral triples bhool jaana.
- `c` ke saamne wale angle ki jagah `a` ke saamne wala angle check karna.

Is chapter ke related problems: `small-range-brute-pair` (ek aur problem jahan limit 100 humein har candidate try karne deti hai) aur `pattern-proof-tiles` (jahan chhote cases ek pattern tak le jaate hain, aur is baar pattern prove hota hai).

Interview follow-ups:

- **Agar `n` 10^4 tak ho to?** Har pair `b ≤ c` ke liye `a` ki achchi values wo hain jinme `a^2 ≥ c^2 - b^2` aur `a ≤ b`: ek range, to use 1 integer square root se gino. Ye O(`n^2`) hai, `n = 10^4` ke liye lagbhag 5 · 10^7.
- **Agar sirf right-angled triangles chahiye to?** `>=` ko `==` me badlo. `n = 200` ke liye ye bahut kam hain, aur bina formula ka loop ab bhi chalta hai.
- **Agar sides sab alag honi chahiye to?** Loops me `a < b < c` use karo; check wahi rehta hai.
- **Agar iski jagah obtuse triangles chahiye to?** `a + b > c` wale triangles gino aur yahan gine gaye achche triangles ghatao; ye 2 checks milkar har triangle ko "koi angle 90 se upar nahi" aur "1 angle 90 se upar" me baant dete hain.

**Revision card:** triple ko `a ≤ b ≤ c` sort karo; uska koi angle 90 degrees se upar nahi theek tab jab `a^2 + b^2 ≥ c^2`, aur ye pehle se `a + b > c` deta hai. `n ≤ 200` ke saath lagbhag 1.35 · 10^6 triples hain, to 3 loops se sab gino. Jaal: chhote `n` se andaaza lagaya formula (triangular numbers, Fibonacci differences), `≥` ki jagah `>`.

**Jab limit chhoti ho, har candidate gino, aur apni soch check ko chhota aur sahi banane me lagao.**
