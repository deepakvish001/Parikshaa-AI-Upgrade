## Samasya

**`t` test cases hain. Har ek me ek rectangle ka area `x` aur perimeter `p` milta hai, jiske sides 1 se 100 tak ke poore numbers hain. 2 sides `a ≤ b` print karo, ya `-1` agar aisa koi rectangle nahi hai.**

```
Input:
3
12 14
16 16
7 13

Output:
3 4
4 4
-1
```

3 by 4 plot ka area 3 · 4 = 12 aur perimeter 2 · (3 + 4) = 14 hai. 4 by 4 plot ka area 16 aur perimeter 16 hai. 13 ka perimeter odd hai, lekin har perimeter 2 · (`a` + `b`) even hota hai, to teesra plot hai hi nahi.

## Samasya samjho

Kahani: Anjali Nashik ke paas sabzi ke bageeche ke liye ek rectangular plot khareedna chahti hai. Land office ke plots ke sides poore metres me hain, har side 1 se 100 ke beech. Seller use sirf 2 numbers batata hai: square metres me area `x` aur uske chaaron taraf ki fence ki length, `p` metres. Anjali ko 2 sides chahiye. Kuch sellers galti karte hain, to 2 numbers kisi bhi plot par fit na hon, aisa bhi ho sakta hai.

**Pehla sawaal jo poochna hai.** Ye chapter aasaan problems ko kuch families me baantta hai. Ye **chhoti range par brute force** family ki hai. Iska pehla sawaal hai: *candidates kitne hain? Agar kam hain, to kya hum sab try kar sakte hain?* Yahan jawab statement se hi uchhal kar aata hai: side 1 se 100 tak ka poora number hai. Chhoti side ke liye sirf 100 mumkin values.

Input aur output, sawaalon ki shakal me:

- **`x` aur `p` kya hain?** 2 poore numbers, har ek 1 se 10^9 tak. Zyaadatar bade numbers kisi plot par fit nahi hote, kyunki zyaada se zyaada 100 by 100 ke plot ka area zyaada se zyaada 10^4 aur perimeter zyaada se zyaada 400 hai.
- **Kitne tests?** 10^4 tak.
- **Print kya karna hai?** `a ≤ b` ke saath `a b`, ya `-1`.
- **Kya 2 alag jawab ho sakte hain?** Nahi. Neeche hum ye prove karte hain: area aur perimeter sides ka pair tay kar dete hain.
- **Kya square allowed hai?** Haan. Yahan `a = b` ek normal rectangle hai, jaise 4 by 4 plot.

> **Note:** Constraints me chhota number ek tohfa hai. "Sides 1 se 100 tak" ka matlab search space bahut chhota hai, chahe `x` aur `p` 10^9 tak jaayein. Formula dhoondhne se pehle statement ki sabse chhoti limit dhoondho.

Solution ki shakal:

```
read t -> for each test: read x, p -> try every short side a -> print "a b" or -1
```

## Hal tak pahuncho

**Chhote cases haath se.** Chalo kuch plots bina kisi method ke, bas try karke hal karte hain.

- `x = 12`, `p = 14`: `a + b` = 7. Jod 7 wale pairs (1, 6), (2, 5), (3, 4) hain. Unke areas 6, 10, 12 hain. Aakhri chalta hai: 3 4.
- `x = 16`, `p = 16`: `a + b` = 8. Pairs (1, 7), (2, 6), (3, 5), (4, 4) ke areas 7, 12, 15, 16 hain. Jawab 4 4.
- `x = 10`, `p = 10`: `a + b` = 5. Pairs (1, 4), (2, 3) ke areas 4 aur 6 hain. Koi bhi 10 nahi: `-1`.
- `x = 4`, `p = 9`: `a + b` 4.5 hoga, poora number nahi. `-1`.
- `x = 150`, `p = 302`: `a + b` = 151, aur 1 · 150 = 150. Lekin 150, 100 metres se lamba hai, to ye plot allowed nahi. Jod 151 wale har doosre pair ki bhi ek side 100 se upar hai. `-1`.

Dekho humne har baar kya kiya. Perimeter ko aadha karke jod `q = a + b` nikala. Phir mumkin `a` par chale, aur `b` `q - a` ki tarah tay ho gaya. Humein sirf area check karna pada.

**Andaaza (guess).** 1 se 100 tak har `a` try karo, `b = q - a` rakho, use rakho agar `a ≤ b ≤ 100` aur `a · b = x`. Agar kuch na bache, to `-1` print karo.

**Proof.** Humein 2 facts chahiye.

*Fact 1: loop har valid plot dhoondh leta hai.* Valid plot ki chhoti side `a` 1 aur 100 ke beech hai, to loop us tak pahunchta hai. Us waqt wo `b = q - a` nikalta hai, jo theek doosri side hai, kyunki `a + b = q`. Phir checks `a ≤ b ≤ 100` aur `a · b = x` paas ho jaate hain. To agar plot hai, loop use print karta hai.

*Fact 2: zyaada se zyaada 1 jawab hai.* Maan lo 2 plots `(a, b)` aur `(c, d)`, `a ≤ b` aur `c ≤ d` ke saath, ka jod `q` aur guna `x` ek hi hai. Tab `(b - a)^2 = (a + b)^2 - 4ab = q^2 - 4x`, aur isi tarah `(d - c)^2 = q^2 - 4x`. To `b - a = d - c`. `a + b = c + d` ke saath milkar isse `a = c` aur `b = d` milta hai. Ye 2 plots ek hi hain. To "sides print karo" ka theek 1 sahi output hai.

**Example 1:** `x = 12`, `p = 14` → `3 4`.

**Kyun ye example?** Ye seedha case hai: loop `a = 1, 2, 3` try karta hai, aur teesra match karta hai.

**Example 2:** `x = 7`, `p = 13` → `-1`.

**Kyun ye example?** Odd perimeter. Integer division 13 ko 6 bana dega, aur laaparwah program phir galat jod dhoondhta hai.

**Example 3:** `x = 10000`, `p = 400` → `100 100`.

**Kyun ye example?** Dono sides theek limit 100 par hain. Jo loop 99 par ruk jaaye, ya `b ≤ 100` ki jagah check `b < 100`, wo ye plot kho deta hai.

**Example 4:** `x = 150`, `p = 302` → `-1`.

**Kyun ye example?** Numbers ek asli rectangle, 1 by 150, par fit hote hain, lekin wo rectangle "zyaada se zyaada 100" ka rule todta hai. Jo program `b` check karna bhool jaaye, wo `1 150` print karta hai.

### Brute force

Sabse seedhi search sides ka har pair try karti hai:

```
for a = 1 .. 100:
    for b = a .. 100:
        if a * b == x and 2 * (a + b) == p: answer = (a, b)
```

Ye har test me 5050 pairs hain, aur 10^4 tests ke saath lagbhag 5 · 10^7 checks. C++ me ye phir bhi paas hota hai. Python me ye dheema hai, aur bekaar bhi: jab `a` aur perimeter pata hain, to `b` ki sirf 1 mumkin value hai. Double loop ko hum apne checker ki tarah rakhte hain.

### Optimal

Andar wala loop hataane ke liye perimeter use karo.

```
if p is odd: print -1
q = p / 2
for a = 1 .. 100:
    b = q - a
    if b < a: stop            (a would be the longer side from now on)
    if b <= 100 and a * b == x: print a b, stop
if nothing printed: print -1
```

**`b < a` loop ko kyun rok sakta hai.** Jaise `a` 1 se badhta hai, `b` 1 se ghatta hai. Jaise hi `b`, `a` se chhota hua, aage ke har pair ki chhoti side doosri jagah par hai. Wo pairs hum pehle hi try kar chuke, 2 sides ulti karke. To kuch naya nahi aa sakta.

**Kitna kaam hai?** Har test me zyaada se zyaada 100 steps, to saare 10^4 tests ke liye zyaada se zyaada 10^6 steps. Ye kisi bhi language me kuch nahi. Chhoti range family ka poora tark yahi hai: limit 100 itni chhoti hai ki uspar loop hi jawab hai.

Chalo sample 1, test 2 chalate hain: `x = 16`, `p = 16`. `p` even hai, `q = 8`. `a = 1`, `b = 7`: area 7. `a = 2`, `b = 6`: area 12. `a = 3`, `b = 5`: area 15. `a = 4`, `b = 4`: area 16, match. `4 4` print karo.

Aur ek `-1` case: `x = 10`, `p = 10`. `q = 5`. `a = 1`, `b = 4`: area 4. `a = 2`, `b = 3`: area 6. `a = 3`, `b = 2`: ab `b < a`, ruko. Kuch match nahi hua, `-1` print karo.

Aur ek bada `p`: `x = 5000`, `p = 999999998`. `q = 499999999`. 1 se 100 tak har `a` ke liye `b` lagbhag 5 · 10^8 hai, 100 se upar, to kuch match nahi hota. Loop phir bhi 100 steps ke baad khatam ho jaata hai.

**Contest me is family ko kaise pehchaano.** Constraints line by line padho aur har variable ke liye poochho, "ye kitni values le sakta hai?" Yahan `x` aur `p` har ek 10^9 values le sakte hain, to un par loop bekaar hai. Lekin unknowns, yani sides, har ek sirf 100 values le sakte hain. Rule of thumb: candidates gino, unhe har candidate ke kaam se aur tests ki ginti se guna karo, aur lagbhag 10^8 simple steps per second se compare karo. Yahan ye 100 · 1 · 10^4 = 10^6 hai, bahut neeche. Jab guna itna chhota ho, to kuch aur smart dhoondhna band karo. Is level ka contest pehle sahi idea ko inaam deta hai, sabse sundar wale ko nahi.

**To phir 2 loops kyun nahi?** Double loop me 5050 pairs hain, aur 5050 · 10^4 lagbhag 5 · 10^7 hai. C++ me ye bhi paas hota hai, to contest me ye bhi theek hota. Phir bhi hum 1 loop pasand karte hain, 2 wajahon se: ye chhota hai, aur Python me bhi tez hai. 2 loops se 1 par aane ka step wahi idea use karta hai jo poori family: har pata equation search se 1 unknown hata deta hai.

**Galat mod 1: bina check ka quadratic formula.** `a` aur `b`, `z^2 - q·z + x = 0` ke 2 roots hain. To `a = (q - √(q^2 - 4x)) / 2` likhne aur jab bhi `q^2 - 4x ≥ 0` ho use print karne ka mann karta hai. Ye dono samples paas karta hai. **Lekin ye galat jawab deta hai!** `x = 6`, `p = 12` ke liye: `q = 6`, `q^2 - 4x = 12`, aur 12 ka integer square root 3 hai. Formula `a = 1`, `b = 5` deta hai, aur `1 5` print karta hai. Lekin 1 · 5 = 5 hai, 6 nahi. Asli jawab `-1` hai: roots 3 ± √3 hain, poore numbers nahi. Formula `x = 150`, `p = 302` ke liye `1 150` bhi print karta hai, limit 100 ko andekha karke. Real numbers ke liye sach formula poore numbers ya limits ke baare me kuch nahi kehta; nateeja tumhe phir bhi check karna hai.

**Galat mod 2: bhool jaana ki `p` even hona chahiye.** Agar tum C++ ya Java me `p % 2` check kiye bina `q = p / 2` likhte ho, to `p = 9` ban jaata hai `q = 4`. `x = 4` ke liye loop `2 · 2 = 4` dhoondhta hai aur `2 2` print karta hai. Lekin 2 by 2 plot ka perimeter 8 hai. Check `p % 2 == 1 → -1` sabse pehle aana chahiye.

**Galat mod 3: `b ≤ 100` bhool jaana.** `a` par loop pehle se `a` ko zyaada se zyaada 100 rakhta hai. Ye sochna aasaan hai ki itna kaafi hai. Aisa nahi hai: `b = q - a` kuch bhi ho sakta hai. Check ke bina `x = 150`, `p = 302` `1 150` print karta hai.

**Galat mod 4: `p / 2` tak search karna.** Agar tum limit 100 use hi nahi karte, to natural loop `for a = 1 .. q - 1` hai. Ye sahi hai, lekin `p` 10^9 ke paas ho to 1 test ke liye 5 · 10^8 steps. Hamari machine par aise 5 tests ne lagbhag 1 second liya, aur ek test file me aise 10^4 ho sakte hain.

> **Note:** Jab tum algebra ka formula use karo, to uska diya jawab original conditions se check karo: poore numbers, limits, aur khud equations. Yahan formula ke baad 1 line ka check `a * b == x` galat mod 1 se bacha leta.

**C++.** `x` aur `p` `int` me fit hote hain. Guna karne se **pehle** `b ≤ 100` check karo, taaki `a * b` zyaada se zyaada 10^4 ho. Agar pehle guna karo, to 5 · 10^8 ke paas `b` ke saath `a * b` `int` me overflow hota hai; jab check turant baad aata hai to ye sanyog se nuksaan nahi karta, lekin "pehle range, phir guna" ki aadat ye sawaal hi khatam kar deti hai.

**Java.** C++ jaisa hi: agar `b` guna se pehle check ho to `int` kaafi hai. `BufferedReader` aur `StringTokenizer` se padho; 10^4 lines chhoti hain, lekin aadat maayne rakhti hai. Output 1 `StringBuilder` me banao.

**Python.** Koi overflow nahi. Loop bilkul pseudocode jaisa hai; `break` use `b < a` par rokta hai.

## Code likho

Type karne se pehle check karo:

- Kya odd `p` ka jawab kisi bhi division se pehle `-1` hai?
- Kya `a` 100 tak, inclusive, chalta hai, aur kya `b ≤ 100` check hota hai?
- Kya print hue jawab me `a ≤ b` hai?
- Jab kuch match na ho to kya loop rukta hai ya `-1` tak pahunchta hai?

[[code-tabs]]

Saare 5 versions ek jaisa karte hain. Odd perimeter turant `-1` deta hai. Warna `q = p / 2`, aur `a` 1 se 100 tak chalta hai `b = q - a` ke saath. Jab `b`, `a` se neeche gire to loop rukta hai. `b ≤ 100` aur area `x` wala pair print hota hai; agar koi na mile, to `-1` rehta hai. Har test 1 line jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:plot-dry-run]]

Pehle test me `q = 7`: areas 6, 10 aur 12 check hote hain, aur teesra match karta hai, to `3 4` print hota hai. Doosre test me `q = 8`: areas 7, 12, 15 aur 16 check hote hain, aur `4 4` print hota hai. Teesre test me perimeter 13 odd hai, to koi area check hi nahi hota, aur `-1` print hota hai.

Edge cases haath se:

- `x = 1`, `p = 4`: 1 by 1 plot. Jawab `1 1`.
- `x = 10000`, `p = 400`: 100 by 100 plot. Jawab `100 100`.
- `x = 100`, `p = 202`: 1 by 100. `b` theek 100 hai, allowed. Jawab `1 100`.
- `x = 101`, `p = 204`: 1 by 101. Allowed nahi. Jawab `-1`.
- `x = 1`, `p = 1`: odd perimeter. Jawab `-1`.
- `x = 6`, `p = 12`: `q^2 - 4x` 12 hai, perfect square nahi. Jawab `-1`.

Phir double loop ke against stress test:

```
for i in $(seq 1 200); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Small mode asli plots, odd perimeters, 100 se upar side wale plots, aur "lagbhag" plots milata hai jahan `q^2 - 4x` perfect square nahi. Reference saari 200 files par brute force se match hua. Aise 200 tests ki ek file par formula version unme se 76 par galat tha, odd-perimeter version 21 par, aur `b ≤ 100` ke bina wala version 31 par.

> **Note:** Apne generator se har tarah ka jaal jaan-boojh kar banwao. 10^9 tak ke random `x` aur `p` lagbhag kabhi asli plot nahi banate, to poora random test har jagah `-1` print karega aur lagbhag kuch nahi pakdega.

**Time complexity:** har test O(100), kul O(100 · `t`), lagbhag 10^6 steps.

**Space complexity:** har test O(1), plus output.

Dilchasp baatein:

- **Chhoti limit hi method hai.** "Sides zyaada se zyaada 100" problem ko 100 steps ka loop bana deta hai, `x` aur `p` kitne bhi bade hon.
- **1 equation 1 loop hataati hai.** `a + b` pata hone se `a` se `b` tay hota hai, to 2 nested loops 1 ban jaate hain.
- **Jod aur guna pair tay karte hain.** `(b - a)^2 = q^2 - 4x` dikhata hai ki zyaada se zyaada 1 pair match kar sakta hai, to jawab unique hai.

Humne kaise test kiya:

- Double-loop brute force ne sainkdon mile-jule chhote tests check kiye.
- Odd perimeters chhoota hua parity check pakadte hain.
- 1 by 150 jaise plots chhoota hua `b ≤ 100` pakadte hain.
- Non-square `q^2 - 4x` wale pairs bina check ka formula pakadte hain.
- 10^9 ke paas `p` wale bahut saare tests `p / 2` tak ki search pakadte hain.

Aam galtiyan:

- Odd `p` ko bina check 2 se divide karna.
- `a` ko 100 se check karna par `b` ko nahi.
- `a · b = x` check kiye bina square-root formula par bharosa.
- `a` ko 100 ki jagah `p / 2` tak chalana.
- `a b` ki jagah `b a` print karna.

Is chapter ke related problems: `triple-under-limit` (ek aur "limit chhoti hai, to sab try karo" problem, 3 numbers ke saath) aur `lucky-digits-count` (jahan `n` bahut bada hone par bhi candidates ka set chhota hai).

Interview follow-ups:

- **Agar sides 10^9 tak ja sakein to?** Tab saari sides try karna bahut dheema hai, aur formula hi method ban jaata hai: `D = q^2 - 4x` 64-bit me nikalo, exact integer square root lo, aur check karo ki `D` perfect square hai, ki `q - √D` even hai, aur ki sides positive hain. Galat mod 1 wala check hi ise sahi banata hai.
- **Agar area aur 1 side pata ho to?** Tab `b = x / a` agar `a`, `x` ko divide kare; koi search nahi.
- **Agar area `x` aur kisi bhi perimeter wale plots ki ginti chahiye to?** `x` ke wo divisors `a` gino jinme `a ≤ √x` aur `x / a ≤ 100`; phir se zyaada se zyaada 100 steps ka loop.
- **3 sides wale box ka kya, jab volume aur surface diye hon?** 2 chhoti sides try karo, har ek 1 se 100 tak, aur teesri nikalo: har test me lagbhag 5000 candidates, ab bhi chhota.

**Revision card:** sides 1 se 100 tak, to har chhoti side `a` try karo, `b = p / 2 - a` ke saath. Odd `p` → `-1`. `a ≤ b ≤ 100` aur `a · b = x` rakho. Har test me zyaada se zyaada 100 steps. Jod aur guna pair tay karte hain, to jawab unique hai. Jaal: bina check ka square-root formula, odd `p`, `b ≤ 100` check nahi, `p / 2` tak loop.

**Jab statement ek chhoti range de, to usme har value try karo, aur baaki 1 equation ko tay karne do.**
