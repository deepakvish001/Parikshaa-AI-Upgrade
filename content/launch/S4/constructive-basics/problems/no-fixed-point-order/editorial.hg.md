## Samasya

**Har class ke `n` students ke roll numbers 1 se `n` tak hain. Har student ko check karne ke liye theek 1 answer copy do, aise ki har copy theek 1 student check kare aur koi student apni khud ki copy check na kare. Aisa koi bhi plan print karo, ya `-1` agar koi plan hai hi nahi.**

```
Input:
3
1
4
3

Output:
-1
2 3 4 1
2 3 1
```

Plan ek list `p[1..n]` hai: student `i` student `p[i]` ki copy check karta hai. 1 student wali class me sirf ek copy hai, aur wo usi student ki hai, to jawab `-1` hai. 4 students ki class ke liye `2 3 4 1` chalta hai: student 1 copy 2 check karta hai, student 2 copy 3, student 3 copy 4, aur student 4 copy 1. Kisi ke paas apni copy nahi hai, aur har copy ek baar use hui.

Ye construction wale chapter ki pehli problem hai. Koi chhupa hua number calculate nahi karna. **Hume ek aisi cheez banani hai jisme ek property ho, aur use print karna hai.** Bahut si cheezon me ye property hoti hai, aur judge unme se koi bhi accept karta hai.

## Samasya samjho

Turant code par mat koodo. Pehle saaf saaf bolte hain ki valid plan kya hai.

Plan `p[1..n]` ko 3 test paas karne hain:

- **Har value ek roll number hai:** har `p[i]` 1 se `n` tak hai.
- **Har copy ek baar check hoti hai:** saari values alag alag hain. 1 se `n` tak ki `n` values ke saath iska matlab hai ki har roll number theek ek baar aata hai. To `p` `1..n` ka ek **permutation** hai.
- **Koi apni copy check nahi karta:** har `i` ke liye `p[i] ≠ i`.

Jis position par `p[i] = i` ho use **fixed point** kehte hain. To kaam ye hai: **`1..n` ka aisa permutation print karo jisme koi fixed point na ho**, ya `-1` agar aisa permutation hai hi nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read n -> if no plan can exist: print -1 -> else build a plan by a fixed rule -> print it
```

Dekho is dhaanche me kya nahi hai: plans par koi search nahi, aur kisi "sahi" output se koi milaan nahi. Construction problem koi bhi valid jawab maangti hai, aur judge ek **checker** program chalata hai jo tumhare print kiye output par upar ke 3 niyam test karta hai.

> **Note:** Sample output ek valid jawab hai, akela jawab nahi. `n = 4` ke liye plans `2 1 4 3`, `4 3 2 1` aur `3 4 1 2` bhi accept hote hain. Sample ka pattern hubahu copy karne ki koshish mat karo; pakka karo ki tumhara output niyam maanta hai.

### Input ke baare me sawaal

- Kitni classes? **1 file me 10^4 tests tak.** Har ek ka jawab apni line par.
- Class kitni badi? **1 se 10^5 students.**
- Total par koi limit? **Haan, saari classes ke size milkar zyada se zyada 10^5 hain.** To poore output me zyada se zyada 10^5 numbers hain.
- Kya `n` 1 ho sakta hai? **Haan.** Yahi wo case hai jisme `-1` chahiye.

### Output ke baare me sawaal

- Ek class ke liye kya print karein? **1 line: ya to space se alag `n` numbers, ya `-1`.**
- Kya jawab unique hai? **Nahi.** `n = 3` ke 2 plans hain, `2 3 1` aur `3 1 2`. Bade `n` ke liye aur bahut zyada. Koi bhi ek accept hota hai.
- Jawab `-1` kab hai? **Yahi to pata karna hai.** Hum `-1` sirf isliye print nahi kar sakte ki hamara pehla idea fail hua; `-1` tabhi sahi hai jab koi plan bilkul na ho.

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Construction problem me ghusne ka sabse accha raasta hai **chhote cases haath se hal karna** aur pattern dhoondhna.

**Example 1:** `n = 1`.

**Kyun ye example?** Ye sabse chhoti class hai, aur akela case hai jiska jawab nahi hai. 1 student aur 1 copy hai, aur copy usi student ki hai. Kuch bhi karo, `p[1] = 1`. To jawab `-1` hai.

**Example 2:** `n = 2`.

**Kyun ye example?** Ye sabse chhoti class hai jiska plan hai, aur plan majboori se tay hai: `2 1`. Student 1 ko copy 2 leni padegi, aur phir student 2 ko copy 1 milti hai. 2 students bas adla badli kar lete hain.

**Example 3:** `n = 3`.

**Kyun ye example?** Ye pehli odd class hai, aur ye sabse natural ideas ko tod deti hai. Chalo `1 2 3` ke saare 6 permutations likhte hain aur fixed points mark karte hain:

- `1 2 3`: teeno, yaani 3, fixed hain.
- `1 3 2`: student 1 fixed hai.
- `2 1 3`: student 3 fixed hai.
- `2 3 1`: koi fixed point nahi. Valid.
- `3 1 2`: koi fixed point nahi. Valid.
- `3 2 1`: student 2 fixed hai.

To `n = 3` ke theek 2 plans hain. Dekho wo kaise dikhte hain. `2 3 1` me har student **agle** student ki copy leta hai, aur aakhri student copy 1 leta hai. `3 1 2` me har student **pichhle** student ki copy leta hai, aur student 1 copy 3 leta hai. Dono class ko 1 jagah ghumaana (rotation) hain.

Chalo rotation ko `n = 4` par shuru se check karte hain. Student 1 copy 2 leta hai, student 2 copy 3, student 3 copy 4, aur student 4, jiska koi agla student nahi, copy 1 leta hai. Plan `2 3 4 1` hai. Copies 2, 3, 4, 1 sab alag hain, aur kisi ke paas apni copy nahi. Ye chalta hai, aur yahi sample ka jawab hai.

Observations:

- **`n = 1` akela impossible case hai.** 1 element ka akela permutation `1` hai, jo fixed hai.
- **1 se shift karne par koi apni jagah nahi rehta,** jab tak kam se kam 2 students hain: agla roll number hamesha ek alag roll number hai.
- **Padosiyon ki adla badli even `n` ke liye chalti hai,** `2 1 4 3 ...`, par odd `n` me aakhri student ka koi partner nahi.
- **List ulatna even `n` ke liye chalta hai,** `n ... 2 1`, par odd `n` me beech wala student wahin reh jaata hai: `3 2 1` me student 2 copy 2 check karta hai.

Aakhri 2 points wahi galat raaste hain jinhe pakadne ke liye ye problem bani hai. Dono ideas sample ki 4 wali class par sahi lagte hain, aur dono 3 wali class par fail hote hain.

### Brute force

Seedha tareeka hai search. Students ko kram se bharo. Student `i` ke liye har wo copy aazmao jo abhi use nahi hui aur `i` nahi hai. Agar kisi student ke liye aazmaane ko koi copy na bache, to peeche jaakar pehle ka koi choice badlo.

```
search(i):
    if i > n: return found
    for v = 1 to n:
        if v != i and v is unused:
            give copy v to student i
            if search(i + 1): return found
            take copy v back
    return not found
```

Ye saaf taur par sahi hai: ye fixed points se bachne wala har permutation dictionary order me aazmaata hai, to plan ho to mil jaata hai aur na ho to `-1` batata hai. Yahi hamara `brute.py` hai, aur tests chhoti classes par hamare asli jawab ko inhi niyamon par jaanchte hain.

Ye kitna dheema hai? Jaldi rukne ke bina `n!` orders dekhne padte hain. `n = 10` ke liye ye pehle hi 3.6 · 10^6 hai, aur `n = 20` ke liye lagbhag 2.4 · 10^18, kisi bhi time limit se bahut aage. Jaldi rukne ke saath search yahan kismat se `2 1 4 3 ...` jaldi dhoondh leta hai, par contest me tum is kismat par kabhi bharosa nahi karna chahoge, aur recursion `n` level gehra hai, limit par 10^5 levels. Jo niyam jawab seedha likh de wo zyada safe aur simple hai.

> **Note:** Construction problem me brute force likhna phir bhi faayde ka hai, chahe wo bahut dheema ho. Use saare chhote `n` par chalao. Agar wo wahan jawab dhoondh le jahan tumhara niyam `-1` print karta hai, to tumhara impossibility wala tark galat hai. Agar wo wahan kuch na dhoondhe jahan tumhara niyam kuch print karta hai, to tumhara checker ya niyam galat hai.

### Optimal

Haath se mila rotation hi poora hal hai:

```
p[i] = i + 1   for i = 1 .. n - 1
p[n] = 1
```

Ek formula me, `p[i] = i % n + 1`. `i < n` ke liye remainder `i % n` khud `i` hai, to `p[i] = i + 1`. `i = n` ke liye remainder 0 hai, to `p[n] = 1`.

**Ye valid kyun hai?** `n ≥ 2` ke liye 3 niyam check karo.

- **Range:** har value 2 se `n` tak hai, ya 1. Sab roll numbers hain.
- **Sab alag:** values `2, 3, ..., n, 1` hain. Yaani `1..n` me se har ek theek ek baar.
- **Koi fixed point nahi:** `i < n` ke liye `p[i] = i + 1 ≠ i`. `i = n` ke liye `p[n] = 1`, aur `1 ≠ n` kyunki `n ≥ 2`.

**`-1` sirf `n = 1` ke liye hi sahi kyun hai?** `n = 1` ke liye akela permutation `1` hai, jo fixed point hai. Har `n ≥ 2` ke liye upar wala rotation ek plan hai. To aur kuch check karne ko nahi bachta.

Shart `n ≥ 2` proof me ek hi jagah use hoti hai, aur formula theek dikhata hai ki iske bina kya bigadta hai: `n = 1` ke liye `1 % 1 + 1 = 1`, wahi fixed point jisse bachna hai. Jo program special case bhool jaata hai wo 1 ki class ke liye `1` print karta hai, aur checker use reject karta hai.

Ab galat raaste detail me.

Pehla hai **ulatna**: `p[i] = n + 1 - i`. Ye ek valid permutation hai, aur `n = 4` ke liye `4 3 2 1` deta hai jisme koi fixed point nahi. Par `p[i] = i` theek tab hota hai jab `i = (n + 1) / 2`, jo odd `n` par poora number hai. `n = 3` ke liye `p[2] = 2`. `n = 7` ke liye `p[4] = 4`. **Ye galat jawab deta hai!** Seekh: kisi construction par bharosa karne se pehle use even aur odd dono size par test karo.

Doosra hai **padosiyon ki adla badli** `2 1 4 3 ...`. Odd `n` me aakhri student apni copy ke saath akela reh jaata hai, `2 1 3`. Ek lalchaane wala "fix" hai ye maan lena ki odd classes impossible hain aur `-1` print karna. Ye galti ka sabse bura roop hai: ye plan maujood hote hue `-1` print karta hai. `n = 3` ke 6 permutations ki hamari list 2 plans dikhati hai, to odd classes impossible nahi hain. Adla badli wale idea ki sahi marammat hai padosiyon ko badlo aur, odd `n` ke liye, aakhri 3 students ko ghumao: `2 1 4 3 6 7 5`. Ye chalta hai, par seedha rotation chhota hai aur `n = 1` ke alawa koi special case nahi.

**Is problem ka checker kaise likhoge?** Wahi 3 niyam. `n` padho. Agar `n = 1`, to sirf `-1` accept hota hai. Warna theek `n` tokens padho, check karo ki har ek 1 se `n` tak ka integer hai, dohraav pakadne ke liye use `seen` array me mark karo, aur check karo ki `i`-va token `i` nahi hai. `n ≥ 2` par `-1` ko reject karo, aur aakhri test ke baad bacha koi bhi token reject karo. Ye checker khud likhna, chahe contest me judge ke paas apna ho, apne construction ko hazaaron size par test karne ka sabse tez tareeka hai.

Practice me ye self-test aisa dikhta hai. Ek chhota loop likho jo har `n` ke liye 1 se 2000 tak tumhara program chalaaye, har output apne checker ko de, aur pehle reject par ruk jaaye. Rotation saare 2000 size paas karta hai. Ulta order `n = 3` par reject hota hai, padosi adla badli `n = 3` par, aur `n = 1` bhoolne wala program bilkul pehle size par. In me se har bug ek second se kam me mil jaata hai, judge ke kisi hidden test par wrong answer dikhaane se bahut pehle.

**C++: rotation, 1 output string me banaya hua.**

```cpp
int t;
cin >> t;
string out;
for (int c = 1; c <= t; c++) {
    int n;
    cin >> n;
    if (n == 1) { out += "-1\n"; continue; }
    for (int i = 1; i <= n; i++) {
        out += to_string(i % n + 1);
        out += (i == n ? '\n' : ' ');
    }
}
cout << out;
```

**Java: wahi `StringBuilder` ke saath.**

```java
int t = in.nextInt();
StringBuilder out = new StringBuilder();
for (int c = 1; c <= t; c++) {
    int n = in.nextInt();
    if (n == 1) { out.append("-1\n"); continue; }
    for (int i = 1; i <= n; i++) {
        out.append(i % n + 1).append(i == n ? '\n' : ' ');
    }
}
System.out.print(out);
```

Poora output pehle jama hota hai aur ek baar print hota hai. 10^5 numbers aur 10^4 lines tak ke saath, Java me har number `System.out.println` se, ya C++ me `endl` ke saath print karna output ko baar baar flush karta hai aur dheema ho sakta hai.

## Code likho

Ye blank-file problem hai: padhna, hal karna aur print karna, sab tum khud likhte ho. Pehle sanity checks:

- Kya tum pehle `t` padhte ho, phir har test ka 1 number `n`?
- Kya `n = 1` ka jawab `-1` hai, aur sirf `n = 1` ka?
- Kya aakhri student ko copy 1 milti hai, taaki copy 1 kho na jaaye?
- Kya har test theek 1 line par khatam hota hai?
- Kya output jama karke ek baar print hota hai?

[[code-tabs]]

Saare 5 programs `t` padhte hain, phir har test ke liye ya to `n = 1` par `-1` print karte hain ya `i` ke 1 se `n` tak `i % n + 1` print karte hain. C++ aur Java output ek string me jama karte hain, C ek buffer me likhta hai, Python aur JavaScript lines jodkar 1 call me likhte hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain aur dekhte hain ki har student ko agli copy kaise milti hai.

[[visual:shift-dry-run]]

1 ki class turant `-1` print karti hai. 4 ki class me students 1, 2 aur 3 ko copies 2, 3 aur 4 milti hain, aur student 4 ghoomkar copy 1 par aata hai. 3 ki class me copies 2, 3 aur 1 ke saath yahi hota hai.

**Time complexity:** har test O(n), to poori file O(total of n), zyada se zyada 10^5 kadam. Har student ki copy 1 formula hai.

**Space complexity:** hamare banaaye output ke liye O(n). Plan ko khud kisi array ki zaroorat nahi; har value calculate hote hi print ho sakti hai.

Dilchasp observations:

- **Construction problem me checker hota hai, expected output nahi.** Tumhara jawab sample se alag hokar bhi sahi ho sakta hai.
- **Chhote cases ne haath se pattern dhoondha.** 3 students ke 6 permutations likhne se jawab aur jaal dono dikh gaye.
- **Impossibility ka proof 1 line ka hai.** 1 student ke paas sirf 1 copy hai. Har doosre size ke liye rotation hai.
- **Dono parity test karo.** Ulatna aur padosiyon ki adla badli sirf even `n` par chalte hain; rotation har `n ≥ 2` par chalta hai.

Humne kaise test kiya:

- Exhaustive search `brute.py` ne har chhota test jaancha.
- 3 ki class, aur 99999 tak ki badi odd classes, ulatne aur adla badli ko todti hain.
- Odd classes us program ko bhi pakadti hain jo har odd `n` par `-1` print karta hai.
- 1 wali bahut si classes wale tests chhoota hua `n = 1` case pakadte hain.
- 10^5 students ki 1 class sabse bada output banati hai, lagbhag 590 KB.
- 10^4 chhoti classes check karti hain ki har test ko apni line mile.

Aam galtiyan:

- Order ulatna, jo odd `n` par beech wale student ko fixed kar deta hai.
- Padosiyon ki adla badli karke odd class ke aakhri student ko akela chhodna.
- Odd `n` par `-1` print karna, jabki sirf `n = 1` impossible hai.
- `n = 1` bhoolna, jisse formula `1` print karta hai.
- Ye sochna ki output sample se hubahu milna chahiye.

Is chapter ki judi problems: `far-apart-neighbours` (aisa permutation jisme padosi values me kam se kam 2 ka farak ho), `spaced-ones-string` (aisi binary string jisme koi 2 ones saath saath na hon) aur `distinct-sum-target` (alag alag numbers jinka sum fixed ho).

Interview follow-ups:

- **Kitne plans hain?** Inhe derangements kehte hain. Unki ginti `D(n)` niyam `D(n) = (n - 1) · (D(n - 1) + D(n - 2))` maanti hai, `D(1) = 0` aur `D(2) = 1` ke saath, to `D(3) = 2` jaise humne likha, aur `D(4) = 9`. Saare orders me se lagbhag `n! / e` me koi fixed point nahi hota.
- **Agar kuch students kuch copies check na kar sakein (dost)?** Tab ye graph par matching problem ban jaati hai, jo aam taur par bahut mushkil hai aur bahut baad me aati hai.
- **Agar dictionary order me sabse pehla plan chahiye?** Padosiyon ko badlo, aur odd `n` ke liye aakhri 3 par `... n-1 n n-2` lagakar ant theek karo: `n = 5` ke liye ye `2 1 4 5 3` deta hai.
- **Agar har student ko kam se kam 2 roll number door ki copy check karni ho?** 1 ki jagah 2 se shift karo, `p[i] = (i + 1) % n + 1`, jo `n ≥ 4` par chalta hai; chhote cases haath se check karo.
- **Agar students gol ghere me baithe hon aur koi padosi ki copy bhi check na kar sake?** Phir se chhote `n` haath se aazmao: pattern, aur impossible size, badal jaate hain.

**Revision card:** `p[i] ≠ i` wala permutation; `-1` sirf `n = 1` ke liye; warna `p[i] = i % n + 1` (2, 3, ..., n, 1); ulatna aur padosi adla badli odd `n` par fail; koi bhi valid plan accept hota hai.

**Construction problem me chhote size haath se hal karo, impossible wale 1 line ke tark se saabit karo, aur phir ye batane ke liye ki jawab sahi hai, sample par nahi, checker par bharosa karo.**
