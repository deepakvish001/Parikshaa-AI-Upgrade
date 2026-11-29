## Samasya

**2 flags, `a` (admit card) aur `p` (photo ID), har ek 0 ya 1 hai. Agar dono 1 hain to `ALLOWED` chhapo. Warna `NOT ALLOWED` chhapo.**

```text
Input:  1 1
Output: ALLOWED
```

If-else chapter me har faisla ek comparison se hota tha. Yahan rule ke 2 hisse hain, aur **dono** sach hone chahiye. Ye `&&`, yaani AND operator, ka pehla aur sabse simple use hai. Problem jaan-boojhkar chhota hai. Maksad ye hai ki aap haath se mehsoos karo ki "dono" ka matlab `&&` kyun hai, `||` kyun nahi.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `a` aur `p`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya koi flag 2 ya -1 ho sakta hai? **Nahi.** Har flag 0 ya 1 hai. Aur kuch nahi.
- Kitne alag inputs ho sakte hain? **Sirf 4:** `0 0`, `0 1`, `1 0`, `1 1`. Aap har ek ko haath se test kar sakte ho.
- Agar dono flags 0 hon to? Student ke paas koi kaagaz nahi. Wo `NOT ALLOWED` hai.
- Kya kaagazon ka order maayne rakhta hai? **Nahi.** Admit card aur photo ID dono barabar zaroori hain.

**Output.** Bilkul 1 line: `ALLOWED` ya `NOT ALLOWED`. `NOT ALLOWED` ke andar wala space dhyaan rakho.

**Process.** 2 chhote sawaal poochho: kya `a` 1 ke barabar hai? Kya `p` 1 ke barabar hai? Dono jawabon ko AND se jodo. Agar juda hua jawab true hai, to student andar jaata hai.

> **Note:** Sirf 4 possible inputs ke saath aap poori truth table likh sakte ho. Jab problem itna chhota ho, to zaroor likho. Truth table `&&` ki jagah galti se likhe `||` ko judge se pehle hi pakad leti hai.

## Hal tak pahuncho

Chalo Nusrat ke saath gate par khade hokar kuch students check karte hain.

**Udaharan 1:** `1 1` → `ALLOWED`

Kyun ye example? Ye pehla sample hai. `a == 1` true hai aur `p == 1` true hai. True aur true ka AND true hai. Sirf yahi input student ko andar jaane deta hai.

**Udaharan 2:** `1 0` → `NOT ALLOWED`

Kyun ye example? Ye doosra sample hai. Admit card hai, par photo ID nahi. `a == 1` true hai, `p == 1` false hai. AND ko dono chahiye, isliye result false hai. `||` wala program yahan `ALLOWED` chhapta. Yahi asli jaal hai.

**Udaharan 3:** `0 1` → `NOT ALLOWED`

Kyun ye example? Ye Udaharan 2 ka ulta hai. Photo ID hai, par admit card gayab hai. Dono ulte cases test karne se pakka hota hai ki aapka code galti se 2 flags ko alag tarah se treat nahi kar raha.

**Udaharan 4:** `0 0` → `NOT ALLOWED`

Kyun ye example? Dono flags barabar hain, par dono 0 hain. Ek lubhaane wala shortcut hai "dono same", yaani `a == p`. Wo shortcut is student ko bina kisi kaagaz ke andar jaane deta hai.

Ye rahi poori truth table:

| a | p | a == 1 | p == 1 | a == 1 && p == 1 | print |
|---|---|---|---|---|---|
| 0 | 0 | false | false | false | NOT ALLOWED |
| 0 | 1 | false | true | false | NOT ALLOWED |
| 1 | 0 | true | false | false | NOT ALLOWED |
| 1 | 1 | true | true | true | ALLOWED |

**Observations.**

- 4 me se sirf 1 row true hai. AND ka yahi shape hai: wo bilkul 1 row me true hota hai.
- OR 4 me se 3 rows me true hota. To `||` 3 tarah ke students ko andar aane deta.
- Rule me shabd "dono" `&&` ka signal hai.

### Brute force

Kaagaz gino. Student ko 2 me se 2 chahiye:

```text
READ a, p
shown ← a + p
IF shown = 2:
    PRINT "ALLOWED"
ELSE:
    PRINT "NOT ALLOWED"
```

Ye sirf isliye chalta hai kyunki har flag bilkul 0 ya 1 hai. Agar input kabhi "2 admit cards dikhaye" ke liye 2 kehta, to ginti jhooth bolti. Ye rule ko chhupa bhi deta hai. Padhne wala "sum 2 hai" dekhta hai, "admit card aur photo ID" nahi. Logical version rule ko statement ke hi shabdon me kehta hai.

### Optimal

```text
READ a, p
IF a = 1 AND p = 1:
    word ← "ALLOWED"
ELSE:
    word ← "NOT ALLOWED"
PRINT word
```

Pehle sample par dono comparisons true hain, isliye `word` `ALLOWED` hai. Doosre par `p == 1` false hai. AND wahin rukta hai, aur `else` block `word` ko `NOT ALLOWED` set karta hai.

**Ek galat mod: `&&` ki jagah `||`.** Ye dekho:

```text
if (a == 1 || p == 1)
```

Ye "admit card ya photo ID" jaisa padhta hai. Ye pehla sample pass kar leta hai. Doosre sample `1 0` par ye `ALLOWED` chhapta hai. Rule ne dono kaha tha. "Dono", "sab" aur "aur saath me" ko AND padho. "Ya", "koi bhi" aur "kam se kam ek" ko OR padho.

> **Note:** Short-circuit AND ko trace karne me madad karta hai. `a == 1 && p == 1` me, agar `a == 1` false hai, to right side check hi nahi hoti. Jawab pehle se false hai. OR me ulta hai: ek true side check khatam kar deti hai.

**Ek aur galat mod: `a == p`.** Ye `1 1` par true hai, `1 0` aur `0 1` par false. 3 inputs par perfect lagta hai. `0 0` par ye true hai, aur bina kaagaz wala student andar chala jaata hai. "Dono same" ka matlab "dono 1" nahi hai.

**Ek chhota galat mod: shabd ulte.** Condition sahi hai, par `NOT ALLOWED` `if` block me hai aur `ALLOWED` `else` block me. Ye tab aasaani se ho jaata hai jab aap "kuch gayab hai" soch rahe ho aur condition "kuch gayab nahi" ki type kar rahe ho. Har block bharne se pehle condition zor se bolo.

## Code likho

Submit se pehle ye check karo:

- Kya operator `&&` hai (Python me `and`), `||` nahi?
- Kya har side poora comparison hai: `a == 1 && p == 1`, `a == 1 && p` nahi?
- Kya `ALLOWED` `if` block me aur `NOT ALLOWED` `else` block me hai?
- Kya `NOT ALLOWED` me bilkul 1 space hai, aur dono shabd capital letters me hain?
- Kya aapne saare 4 inputs try kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `1 1` par dry-run karte hain.

[[visual:exam-entry-dry-run]]

| Step | a | p | word |
|---|---|---|---|
| read | 1 | 1 | – |
| check | 1 | 1 | – |
| allow | 1 | 1 | ALLOWED |

Phir `ALLOWED` chhapta hai. Is input ke liye `else` block kabhi nahi chalta.

**Time complexity (samay) kya hai?** O(1). Zyada se zyada 2 comparisons aur 1 print. Brute force bhi O(1) hai: ek addition aur ek comparison.

**Space complexity kya hai?** O(1): 2 flags aur ek word.

**Dilchasp observations.**

- C++ me `if (a && p)` bhi chalta hai, kyunki C++ 1 ko true aur 0 ko false maanta hai. Java ise allow nahi karta: wahan `int` `boolean` nahi hai. Dono me `a == 1 && p == 1` likho.
- Ulta rule, "student ko waapas bhejo", `a == 0 || p == 0` hai. Ye De Morgan hai: AND ka NOT, NOTs ka OR ban jaata hai.
- 2 flags ke saath 4 inputs hain. 3 flags ke saath 8 hote. Har flag ke saath truth table double hoti hai.

**Aam galtiyan.**

- `&&` ki jagah `||`, jo ek kaagaz wale student ko andar aane deta hai.
- `a == p`, jo bina kaagaz wale ko andar aane deta hai.
- 2 shabd galat branches me.
- `NOTALLOWED` ya `Not Allowed`: judge shabdon ko bilkul waise hi compare karta hai.

> **Note:** 2 flags wale rule ke tests saare 4 inputs cover karne chahiye. Yahan tests kuch inputs jaan-boojhkar dohraate hain. Har ek alag galat program pakadne ke liye hai.

**Related problems.** `weekend-or-holiday` is problem ka OR wala jodidaar hai: wahan ek true hissa kaafi hai. `in-range-inclusive` ek hi number par 2 comparisons jodne ke liye `&&` use karta hai.

**Interview follow-up.** Centre teesra rule jodta hai: student ke paas phone nahi hona chahiye (`m` 1 hai agar phone mila). Condition kaise badlegi? Wo `a == 1 && p == 1 && m == 0` ban jaati hai. AND saaf tarah se chain hota hai: har hissa sach hona chahiye. Short-circuit ke saath check pehle fail hone wale hisse par ruk jaata hai.

**"Dono" ka matlab `&&` hai, aur 4 rows ki truth table ise saabit karti hai.**
