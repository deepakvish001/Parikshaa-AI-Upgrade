## Samasya

**Ek poora number `n` padho, 1 se 100000 tak. 2 se `n` tak ka har even number chhapo, order me, ek line par, do numbers ke beech 1 space ke saath. Agar koi even number nahi hai (jab `n` = 1), to ek khaali line chhapo.**

```text
Input:  10
Output: 2 4 6 8 10
```

Ye sawaal counting loop me do naye idea jodta hai. Pehla, counter ko 1 se hi badhna zaroori nahi: wo 2 se kood sakta hai aur sirf even numbers par utar sakta hai. Doosra, bahut se numbers **ek** line par jaate hain, isliye spaces dhyaan se rakhne padte hain: do numbers ke beech, par pehle number se pehle nahi.

## Samasya samjho

**Input.** Ek poora number `n`, Sukhram ki gali ka aakhri ghar number. Starter ne use pehle se `n` naam ke `int` me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** 2 se 1 tak koi even number nahi, isliye output ek khaali line hai.
- Kya `n` odd ho sakta hai, jaise 7? **Haan.** Tab aakhri even number 6 hai, `n` se ek kam.
- Kya `n` even ho sakta hai, jaise 10? **Haan.** Tab khud `n` sabse aakhir me chhapta hai.
- Kya `n` 100000 ho sakta hai? **Haan.** Tab 50000 numbers ek line par jaate hain.

**Output.** Ek line. Usme wo even numbers 2, 4, 6, … hain jo zyada se zyada `n` hain, ek-ek space se alag.

**Process.** Counter 2 par shuru karo. Jab tak wo zyada se zyada `n` hai, use chhapo (pehla na ho to usse pehle ek space ke saath), aur 2 jodo. Aakhir me ek newline chhapo.

> **Note:** "`n` tak" me `n` shaamil hai. `n` = 10 ke liye line 10 par khatam hoti hai. Isliye condition `i <= n` hai, `i < n` nahi.

## Hal tak pahuncho

Chalo Sukhram ke saath gali me chalte hain aur baayein taraf ke ghar number padhte hain.

**Udaharan 1:** `10` → `2 4 6 8 10`

Kyun ye example? Ye pehla sample hai. `n` even hai, isliye khud `n` aakhri number hai. Ye 2 ka kadam aur numbers ke beech ke spaces dikhata hai.

**Udaharan 2:** `7` → `2 4 6`

Kyun ye example? Ye doosra sample hai. `n` odd hai. 6 ke baad counter 8 par koodta hai, aur `8 <= 7` false hai, isliye loop rukta hai. Counter kabhi 7 par nahi utarta, aur ye theek hai.

**Udaharan 3:** `1` → ek khaali line

Kyun ye example? Ye sabse chhota input hai. Counter 2 par shuru hota hai, aur `2 <= 1` pehle se false hai. Loop 0 round chalta hai, aur sirf aakhri newline chhapti hai.

**Udaharan 4:** `2` → `2`

Kyun ye example? Isme bilkul 1 number hai. Line par koi space nahi hona chahiye, na 2 se pehle na baad me.

**Observations.**

- Even numbers 2 ki doori par hain. 2 se shuru karke 2 jodne se sab even numbers aate hain aur kuch aur nahi.
- Pehla number hamesha 2 hai. Isliye "kya ye pehla number hai?" wahi sawaal hai jo "kya `i` 2 ke barabar hai?". Space `i` se pehle tabhi jaata hai jab `i > 2` ho.
- Newline ek baar chhapti hai, loop ke baad. Isi se output ek line banta hai, khaali line bhi.
- Loop lagbhag `n` / 2 round chalta hai: `n` = 10 ke liye 5 round, `n` = 7 ke liye 3 round.

### Brute force

1 se `n` tak har ghar number check karo, aur wo rakho jinme 2 se bhaag dene par koi shesh na bache:

```text
READ n
k ← 1
first ← true
WHILE k <= n:
    IF k % 2 == 0:
        IF NOT first: PRINT " "
        PRINT k
        first ← false
    k ← k + 1
PRINT newline
```

Ye chalta hai, aur "even" ka matlab shabd-dar-shabd follow karta hai. Par iske aadhe round odd number thukrane ke alaawa kuch nahi karte. Spaces ke liye ise ek alag `first` flag bhi chahiye.

### Optimal

2 ke kadam se chalo, taaki har round ek even number par utre:

```text
READ n
i ← 2
WHILE i <= n:
    IF i > 2: PRINT " "
    PRINT i
    i ← i + 2
PRINT newline
```

Har round ek number chhapta hai, aur pehla number pehchaanna aasaan hai, kyunki wo 2 hai.

**Ek galat mod: 1 ka kadam.** Agar tum 1 se shuru karo aur aadat se `i++` likho, to loop har ghar number chhapta hai: `1 2 3 4 5 6 7 8 9 10`. Odd numbers chupke se ghus jaate hain. Badlaav wali line tay karti hai ki loop kaunse numbers dekhega, isliye wo `i += 2` honi chahiye.

**Ek aur galat mod: 0 se shuru karna.** 0 even number hai, isliye `i = 0` sahi lagta hai. Par gali me ghar number 0 nahi hai, aur sawaal 2 se numbers maangta hai. Ab har line ek extra `0` se shuru hoti hai, aur `n` = 1 ke liye program khaali line ki jagah `0` chhapta hai.

> **Note:** Loop likhne se pehle zor se bolo ki use kaunsi pehli value aur kaunsi aakhri value dekhni hai. Yahan: "pehli 2, aakhri sabse bada even number jo zyada se zyada `n` ho". Phir apni shuruaat aur condition ko in do values se milao.

## Code likho

Submit se pehle ye check karo:

- Kya `i` 2 se shuru hota hai, 0 ya 1 se nahi?
- Kya `i` har round 2 se badhta hai?
- Kya condition `i <= n` hai, taaki even `n` chhape?
- Kya pehle number ko chhod kar har number se pehle ek space hai, aur aakhir me koi space nahi?
- Kya newline ek baar, loop ke baad, chhapti hai?
- `n` = 1 ke liye, kya program sirf ek khaali line chhapta hai?

[[code-tabs]]

Java me line ek `StringBuilder` me banti hai aur ek baar chhapti hai: 50000 numbers ke saath tukda-tukda chhapna dheema hota. C aur C++ me har number turant chhapna kaafi tez hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `10`, par dry-run karte hain.

[[visual:even-dry-run]]

| Round | i | pehle space? | ab tak line | baad me i |
|---|---|---|---|---|
| 1 | 2 | nahi | `2` | 4 |
| 2 | 4 | haan | `2 4` | 6 |
| 3 | 6 | haan | `2 4 6` | 8 |
| 4 | 8 | haan | `2 4 6 8` | 10 |
| 5 | 10 | haan | `2 4 6 8 10` | 12 |

Ab `i` 12 hai, `12 <= 10` false hai, aur loop rukta hai. Newline line ko khatam karti hai. `n` = 10 ke liye 5 round.

**Time complexity (samay) kya hai?** O(n): lagbhag `n` / 2 round. Brute force `n` round karta hai. Dono O(n) hain, par 2 ka kadam aadha kaam karta hai.

**Space complexity kya hai?** C aur C++ me O(1), jo chalte-chalte chhapte hain. Java aur Python tabs pehle line banate hain, isliye wo output text ke liye jagah lete hain.

**Dilchasp observations.**

- Loop ke baad `i`, `n` se bada pehla even number hota hai: `n` = 10 ke liye 12, aur `n` = 7 ke liye 8.
- Odd `n` ke liye counter `n` ke upar se kood jaata hai. Isiliye condition `<=` ya `<` honi chahiye, kabhi `==` ya `!=` nahi: `i != n` aur odd `n` ke saath loop kabhi nahi rukta.
- Judge line ke aakhir ke spaces ignore karta hai, par line ki shuruaat me space, ya lagaatar 2 spaces, galat jawab hai.

**Aam galtiyan.**

- 1 ka kadam, jisse odd numbers aa jaate hain.
- 0 se shuru karna, jisse ek extra `0` aata hai.
- `i < n` likhna, jisse even `n` kho jaata hai.
- Loop ke andar newline chhapna, jisse har number apni alag line par jaata hai.
- Pehle number se pehle space chhapna.
- `while (i != n)` use karna, jo odd `n` ke liye kabhi nahi rukta aur Time Limit Exceeded deta hai.

> **Note:** 1 se bade kadam wala loop apni aakhri value ke upar se kood sakta hai. Use hamesha `<=` ya `<` se roko, jo koode hue value ko bhi pakad lete hain.

**Related problems.** `table-of-n` har round ek line chhapta hai, isliye use rounds ke beech spaces nahi sambhalne padte. `count-digits-while` bhi har round apna variable 1 ke alaawa kisi aur tarah badalta hai: wo 10 se bhaag deta hai.

**Interview follow-up.** Gali ki doosri taraf ke odd ghar number kaise chhapoge? 1 se shuru karo aur 2 ka kadam rakho; ab pehla number 1 hai, isliye space wala test `i > 1` ban jaata hai. Phir poochho: diye gaye `n` ke liye kitne numbers chhapte hain? `n` = 7 aur `n` = 10 ke liye haath se nikaalo.

**Jo pehli value chahiye wahan se shuru karo, values ke beech ki doori jitna kadam lo, `<=` se roko, aur space numbers ke beech rakho, pehle number se pehle kabhi nahi.**
