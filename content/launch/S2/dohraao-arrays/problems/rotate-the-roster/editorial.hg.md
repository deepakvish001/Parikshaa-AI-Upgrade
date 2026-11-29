## Samasya

**Har team ke liye hume `n` naamon ki ek line, ek turn counter `k` jo `10^18` jitna bada ho sakta hai, aur ek disha `L` ya `R` milti hai. Us disha me `k` turns ke baad line print karni hai.**

```text
Input                        Output
2                            Chetan Divya Asha Bilal
4 999999999999999998 L       Gopal Ekta Farhan
Asha Bilal Chetan Divya
3 7 R
Ekta Farhan Gopal
```

Pehli team me 4 naam hain, aur 4 turns ke har poore chakkar ko nikaalne ke baad bada counter 2 bachata hai, isliye Asha aur Bilal aakhir me jaate hain. Doosri team `7 % 3 = 1` baar right ghoomti hai, isliye Gopal aage aata hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Turn", "aakhir me chala jaata hai" aur "aage aa jaata hai" jaise shabd rotation ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **teams** milti hain. Har team alag hai: apne naam, apna `k`, apni disha.
- Ek turn **left** pehle naam ko aakhir me le jaata hai. `A B C D` ban jaata hai `B C D A`.
- Ek turn **right** aakhri naam ko aage le aata hai. `A B C D` ban jaata hai `D A B C`.
- `k` **`10^18` jitna bada** ho sakta hai. Ye 32-bit `int` se bahut aage hai, aur kisi bhi loop se bhi jo hum chala sakein.
- Naam **shabd** hain, aur do batters ka naam same ho sakta hai. Hum jagah hilaate hain, values nahi, isliye iske liye kuch khaas nahi karna.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each team: read n, k (64-bit) and d, read n names
    //     s = k % n, and for R turn it into a left turn
    //     print the new row: box i gets old box (s + i) % n
    return 0;
}
```

### Input ke baare me sawaal

- Kya kisi team me 0 naam ho sakte hain? **Nahi**. `n` kam se kam 1 hai.
- Kya `k` 0 ho sakta hai? **Haan**. Tab kuch nahi hilta.
- Kya `k` ek `int` me aata hai? **Nahi**. C++ me `long long`, Java me `long`, JavaScript me `BigInt` chahiye.
- Kya naam dohra sakte hain? **Haan**.

### Output ke baare me sawaal

- Har team ki ek line, naam single spaces ke saath. Aakhir me koi space nahi.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 4, k = 2, L:   A B C D  ->  C D A B
```

**Kyun ye example?** Ye sabse seedha asli case hai: do naam aage se nikal kar usi kram me aakhir me jud jaate hain.

```text
n = 3, k = 3, R:   A B C    ->  A B C
n = 3, k = 4, R:   A B C    ->  C A B
```

**Kyun ye example?** `n` turns ke baad har koi wapas ghar par hai. To 4 turns, 1 turn jaise hi hain. Bade `k` ki chaabi yahi hai.

```text
n = 4, k = 1, R:   A B C D  ->  D A B C
n = 4, k = 3, L:   A B C D  ->  D A B C
```

**Kyun ye example?** Ek right turn wahi line deta hai jo teen left turns. To `s` ka right turn, `n - s` ka left turn hai, aur hume sirf ek tarah ka turn likhna hai.

Kuch observations:

- Sirf `s = k % n` turns maayne rakhte hain. `s` hamesha `n` se chhota hai, isliye wo `int` me aa jaata hai, chahe `k` na aaye.
- `s` ka right, `(n - s) % n` ka left hai. Extra `% n` `s = 0` ko 0 hi rakhta hai.
- `s` left turns ke baad aage wala naam purana `names[s]` hai, phir `names[s + 1]`, aur aise hi, ghoom kar `names[0]` tak. To **nayi line ka box `i` `names[(s + i) % n]` rakhta hai**.

### Brute force

Turns ek-ek karke karo. Hum pehle hi jaante hain ki `k` ko chhota karna hai, warna `10^18` kadam kabhi khatam nahi honge:

```python
for _ in range(k % n):
    if d == "L":
        names = names[1:] + names[:1]
    else:
        names = names[-1:] + names[:-1]
```

Har kadam saare `n` naam hilata hai, aur `n - 1` tak kadam ho sakte hain, isliye ye lagbhag `n²` moves hain. Ek team me `5·10^4` naam ho to ye `2.5·10^9` hai. Bahut dheema.

### Optimal

`s = k % n` ek baar nikaalo. `R` ke liye `s = (n - s) % n` karo. Phir ek pass me nayi line banao: box `i` ko `names[(s + i) % n]` milta hai.

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke:

- Team 1: `n = 4`, aur `999999999999999998 % 4 = 2`, isliye `s = 2`. Disha `L` hai, to `s` 2 hi rehta hai.
- Box 0 ko `names[2]` = Chetan milta hai. Box 1 ko `names[3]` = Divya.
- Box 2 ko `names[(2 + 2) % 4]` = `names[0]` = Asha milta hai. Box 3 ko `names[1]` = Bilal.
- Team 2: `n = 3`, `7 % 3 = 1`. Disha `R` hai, to `s = (3 - 1) % 3 = 2`.
- Box 0 ko `names[2]` = Gopal, box 1 ko `names[0]` = Ekta, box 2 ko `names[1]` = Farhan.

Ek galat mod jo dekhne layak hai: hum `k` ko `int` me padhte hain "kyunki `n` chhota hai". Java me `Integer.parseInt("999999999999999998")` exception phenkta hai aur program pehli team par hi crash ho jaata hai. C++ me read fail hota hai, `k` sabse bada `int` ban jaata hai, aur uske baad ka har read bhi fail hota hai. **Seekh: kisi number ka type chunne se pehle uski range dekho. Jawab chhota ho sakta hai jabki input bahut bada ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `k` 64-bit number me padha gaya? Haan.
- Kya kisi bhi loop se pehle `s` ko `k % n` liya? Haan.
- Kya `R` `s` ko `(n - s) % n` bana deta hai? Haan.
- Kya `s = 0` (`k = 0` ya `n = 1` par) line ko bina badle print karta hai? Haan: box `i` ko `names[i]` milta hai.
- Kya naam single spaces se jude hain, har team ki ek line? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har team pehle apna counter chhota karti hai, aur phir nayi line box-box karke bharti hai.

[[visual:rotate-the-roster-dry-run]]

### Time complexity kya hai?

`k % n` lena ek kadam hai, aur nayi line ek pass hai, isliye Time complexity har team ki `O(n)` hai, poore input par `O(5·10^4)`.

### Space complexity kya hai?

Nayi line ke liye `O(n)`. Ye teen reversals se in place bhi ho sakta hai, jo tumne modification chapter me dekha, par doosri line zyada seedhi hai aur yahan kaafi tez hai.

### Dilchasp observations

- Dohraav ki badi ginti aksar `%` se chhoti ho jaati hai: line me sirf `n` alag jagah hain.
- Do dishayein ek chhote formula se ek ban gayin. Kam cases matlab kam bugs.
- Index formula `(s + i) % n` wahi ghoom kar aane wala idea hai jo gol chakkar me chalne me hota hai.

### Aam galtiyan

- `k` ko `int` me padhna.
- Disha ko nazarandaaz karna, jisse har team left ghoomti hai.
- Turns ko ek-ek karke, `k` baar chalana. `k = 10^18` par program kabhi khatam nahi hota.

### Hamare tests kin edge cases ko jaanchte hain

Akela batter, `k = 0`, `n` ka multiple `k`, `2^31 - 1` se thoda upar `k`, `k = 10^18`, aadha chakkar (jahan left aur right ek jaise hain), dohraaye naam, aur 10 letters wale naamon ki lambi lines.

### Interview follow-ups

- "Ise in place karo, `O(1)` extra jagah me." Pehle `s` ko ulto, baaki ko ulto, poori line ko ulto.
- "Har team ke kai queries hain, har ek ka apna `k`." Ek chalta hua offset rakho aur sirf poochhne par print karo.

**Reflection naye idea ko purane se jodta hai: ye modification chapter ka `k % n` rotation hai, ab naamon par, aur saath me functions wala 64-bit padhne ka niyam.**
