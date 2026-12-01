## Samasya

**`n` slips ki ek spike ek chain hai: `h` sabse upar wali slip hai aur `next[i]` `i` ke neeche wali slip (`0` = koi nahi). Chain ke saath token numbers kabhi neeche nahi jaate. Relink karke har token ki sirf pehli slip rakho, `O(1)` extra memory ke saath, aur print karo ki kitni slips hati aur kaun se tokens bache.**

```text
Input                                  Output
1                                      3
7 5                                    2041 2042 2045 2048
2045 2041 2045 2048 2041 2045 2042
6 7 4 0 2 3 1
```

Slip 5 se chain `5 2 7 1 6 3 4` hai, aur uske saath tokens `2041 2041 2042 2045 2045 2045 2048`. Ek extra `2041` aur do extra `2045` slips jaati hain: kul 3 slips.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me yahan sabse kaam ka sawaal hai "kya list sorted hai?" Jawab haan hai, aur ye sab kuch badal deta hai: ye "kya maine ye value pehle kahin dekhi?" ko "kya ye theek pehle wali jaisi hai?" bana deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har spike **links ki ek chain** hai: `h` upar wali slip hai, `next[i]` `i` ke neeche wali slip.
- Chain ke saath tokens **kabhi neeche nahi jaate**. To barabar tokens hamesha ek **block** me, saath-saath baithte hain.
- Har block se hum **pehli** slip (sabse upar wali) rakhte hain aur baaki hatate hain.
- Hum **relink** karke hatate hain: hataayi slip ke upar wali slip ab uske neeche wali slip se judti hai.
- Har spike ke liye hum **do** lines print karte hain: hataayi ginti, phir bache tokens.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int removeDuplicates(const vector<int>& tok, vector<int>& nxt, int head) {
    // walk down; unlink every slip whose token equals the kept slip above it
    // return how many slips were unlinked
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (tokens, links, upar wali slip) aur bahar kya aata hai (ek ginti). Nayi chain `nxt` ke andar rehti hai, aur uska top abhi bhi `head` hai.

### Input ke baare me sawaal

- Kya spike me ek slip ho sakti hai? **Haan.** Tab kuch nahi hat-ta.
- Kya har slip ka token same ho sakta hai? **Haan.** Tab sirf upar wali slip bachti hai.
- Kya koi dohraav na ho, aisa ho sakta hai? **Haan.** Tab hum `0` aur wahi tokens print karte hain.
- Kya ek token teen ya zyada baar aa sakta hai? **Haan.** Ye case ek aam pehli koshish tod deta hai.
- Kya slip labels chain ke saath `1, 2, 3, …` hain? **Nahi.** Kram sirf chain deti hai.
- Kitna bada? **`10^4` spikes tak, kul milakar zyada se zyada `5 · 10^4` slips, tokens `10^5` tak.**

### Output ke baare me sawaal

- Kya upar wali slip hat sakti hai? **Nahi.** Wo hamesha apne token ki pehli slip hai. To list kabhi khaali nahi hoti.
- Kya print karna hai? **Ginti**, phir bachi slips ke **tokens** (slip labels nahi).

> **Note:** "Top kabhi nahi badalta" ek tohfa hai. Kai delete samasyaon ko dummy node chahiye kyunki pehla node ja sakta hai. Yahan nahi ja sakta, to hum walk head se hi shuru kar sakte hain.

### Kya store karein

Input pehle se ek **array pool** hai: slip `i` node `i` hai, `tok[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hume na dummy chahiye na extra arrays, bas ek pointer `cur` aur ek counter.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har spike ko token se likhte hain, upar se.

```text
4 4 5          ->  4 5          removed 1
```

**Kyun ye example?** Sabse saada dohraav: ek jodi. Pehla `4` seedha `5` se judna chahiye.

```text
9 9 9 10       ->  9 10         removed 2
```

**Kyun ye example?** Lagaataar teen barabar tokens. Doosra `9` hatne ke baad, pehle `9` ke neeche wali slip **teesra** `9` hai, jo bhi dohraav hai. Jo code har hatane ke baad aage badh jaata hai, wo pehle `9` ko teesre se kabhi nahi milata.

```text
3 4 4          ->  3 4          removed 1
```

**Kyun ye example?** Dohraav bilkul **neeche** hai. Jo loop ek slip pehle ruk jaata hai wo aakhri jodi ko kabhi nahi dekhta.

Haath se chalane ke liye hum pehla sample lenge. Usme upar ek jodi hai, beech me teen ka ek run, aur neeche ek akela token.

Kuch observations:

- Kyunki tokens sorted hain, ek slip dohri **theek tabhi** hai jab uska token theek upar wali rakhi gayi slip ke token ke barabar ho. Har slip par ek comparison kaafi hai.
- Slip hatane ke liye hum uske **upar** wali slip ka link badalte hain. To hum ek rakhi gayi slip `cur` par khade hote hain aur uske neeche wali slip `nxt[cur]` ko dekhte hain.
- Upar wali slip hamesha rehti hai, to `cur` bina dummy ke `head` se shuru ho sakta hai.
- Har slip ek baar milaayi jaati hai aur zyada se zyada ek baar hat-ti hai, to har spike ke liye `O(n)` lakshya hai.

### Brute force

Sabse seedha idea relink ki jagah copy karta hai. Chain par chalo aur har wo token copy karo jo pichhle copy kiye token se alag ho.

```python
keep = []
cur = head
while cur != 0:
    if not keep or keep[-1] != tok[cur]:
        keep.append(tok[cur])
    cur = nxt[cur]
removed = n - len(keep)
```

Ye sahi hai aur `O(n)` hai, aur chhote tests ke liye hamara **checker** hai. Par ye ek doosri list banata hai. Asli program me list doosre code ke saath saajhi hoti hai jo uska head pakde hue hai, aur kaam list ko khud theek karna hai, `O(1)` extra memory ke saath.

Ek dheema idea bhi hai jo bhool jaata hai ki list sorted hai: har slip ke liye upar se rakhi gayi slips par chalo aur poochho "kya ye token pehle se hai?". Ye kisi bhi list par chalta hai, sorted ho ya nahi. Par har check poore rakhe hisse par chal sakta hai, to `5 · 10^4` alag tokens wali spike lagbhag `1.25 · 10^9` steps leti hai. Hamara `anti` test theek aisi spike hai, aur is idea ka time khatam ho jaata hai. **Sorted hona wo hint hai jo tumhe diya gaya; use use karo.**

### Optimal

Chalo boxes aur arrows se ek dohraav hatate hain. `cur` pehle `9` par khada hai:

```text
before:   cur -> [9] -> [9] -> [9] -> [10] -> 0
after 1:  cur -> [9] ---------> [9] -> [10] -> 0     nxt[cur] = nxt[after]
after 2:  cur -> [9] ----------------> [10] -> 0     nxt[cur] = nxt[after]
```

Har hatana ek line hai: `nxt[cur] = nxt[after]`, jahan `after = nxt[cur]`. Aur ye hai asli step: **hatane ke baad `cur` rukta hai**. Ab `cur` ke neeche wali slip nayi hai, aur wo ek aur `9` ho sakti hai. Sirf jab neeche wali slip ka token **alag** ho, tab hum `cur` ko neeche us par le jaate hain.

```python
def remove_duplicates(tok, nxt, head):
    removed = 0
    cur = head
    while nxt[cur] != 0:
        after = nxt[cur]
        if tok[after] == tok[cur]:
            nxt[cur] = nxt[after]
            removed += 1
        else:
            cur = after
    return removed
```

Chalo pehla sample haath se chalaate hain. Chain `5 2 7 1 6 3 4` hai, tokens `2041 2041 2042 2045 2045 2045 2048` ke saath.

```text
cur  after  tok[after]  action                  removed  chain from the top
5    2      2041        nxt[5] = nxt[2] = 7     1        5 7 1 6 3 4
5    7      2042        new token, cur = 7      1        5 7 1 6 3 4
7    1      2045        new token, cur = 1      1        5 7 1 6 3 4
1    6      2045        nxt[1] = nxt[6] = 3     2        5 7 1 3 4
1    3      2045        nxt[1] = nxt[3] = 4     3        5 7 1 4
1    4      2048        new token, cur = 4      3        5 7 1 4
4    -      -           nxt[4] = 0, stop        3        5 7 1 4
```

Function `3` lautata hai, aur slip 5 se walk `2041 2042 2045 2048` print karti hai. Mel khaata hai.

Rows 4 aur 5 dekho: `cur` lagaataar do hatane ke liye slip 1 par rukta hai. Teen barabar tokens ka run aise hi ek me simatta hai. Aur aakhri asli row dekho: neeche wali slip `4` ko bhi har doosri slip ki tarah milaaya gaya, kyunki loop tab tak chalta hai jab tak `cur` ke neeche **koi bhi** slip ho.

Ab doosre sample ki beech wali spike: token `300` ki paanch slips. `cur` upar wali slip hai, aur wo kabhi nahi hilta: har round uske neeche wali slip hatata hai, chaar baar, jab tak `nxt[cur]` `0` na ho. Ginti `4` hai, aur ek `300` bachta hai. Us sample ki baaki do spikes shaant cases hain. Ek slip wali spike loop me ghusti hi nahi, kyunki upar wali slip ke neeche kuch nahi, to ginti `0` rehti hai. Spike `1 2 3` loop me do baar ghusti hai, aur dono baar neeche wali slip ka token naya hai, to `cur` bas neeche chalta hai aur kuch nahi badalta.

Asli nodes ke saath loop waisa hi padhta hai, ek-ek arrow. C++ me ye `while (cur->next)` ban jaata hai, test `cur->next->tok == cur->tok` hai, aur hatana `Node* gone = cur->next; cur->next = gone->next; delete gone;` hai. Un teen steps ka kram maayne rakhta hai: `gone->next` ko `delete` se **pehle** padho, baad me kabhi nahi. Java me hatana bas `cur.next = cur.next.next;` hai aur jab koi slip ki taraf point nahi karta to garbage collector use free kar deta hai. Array version aur pointer version wahi boxes aur arrows hain, do tarah se banaye hue.

> **Note:** "Hatane ke baad ruko, sirf rakhne ke baad hilo" wahi niyam hai jo tumne value se delete karte waqt dekha tha. Ye har baar aata hai jab koi loop us list se nodes hatata hai jis par wo chal raha hai. Agar tumhari `cur = next` line dono branches par chalti hai, to poochho ki kya naye padosi ko kabhi jaancha gaya.

Ye hamesha sahi kyun hai? Har round se pehle ye vaakya sach rakho: **"`head` se `cur` tak ki chain ab tak dekhe har token ki theek ek slip rakhti hai, kram me, aur `cur` unme sabse bada rakhta hai."** Shuru me ye sach hai: sirf upar wali slip dekhi gayi. Agar neeche wali slip ka token `cur` jaisa hai, to wo dohraav hai (sorted kram ka matlab wo sirf aakhri token ke barabar ho sakti hai), aur use hatane se vaakya sach rehta hai. Agar uska token naya hai, to wo us token ki pehli slip hai, aur `cur` us par aata hai: ab bhi sach. Jab `cur` ke neeche kuch nahi, har slip dekhi ja chuki hai.

Ab chaar galat mod jo dekhne laayak hain.

**Galat mod 1: hatane ke baad aage badhna.**

```cpp
if (tok[after] == tok[cur]) {
    nxt[cur] = nxt[after];
    removed++;
}
cur = nxt[cur];   // runs after a removal too
```

`9 9 9 10` par ye doosra `9` hatata hai aur phir teesre `9` par chala jaata hai, to output `9 9 10` hai. Jodiyan phir bhi chalti hain, to sirf jodiyon wala jaldi ka test pass ho jaata hai. **Seekh: agle node ko alag karne ke baad `cur` ke peeche wala node bina jaancha hai. Mat hilo.**

**Galat mod 2: Java me boxed integers.** Agar node ek `Integer` rakhta hai (jaise `List<Integer>` ya generic node rakhta hai), to `cur.next.token == cur.token` do **objects** milata hai, do numbers nahi. Java `-128` se `127` tak har value ke liye ek saajha object rakhta hai, to chhote tokens sanyog se barabar nikalte hain, aur `2045` nahi. Pehle sample par kuch nahi hat-ta. **Seekh: boxed numbers ko `.equals()` se milao, ya pehle unhe `int` me unbox karo.**

**Galat mod 3: ek slip pehle rukna.** `while nxt[cur] != 0 and nxt[nxt[cur]] != 0` jaisa loop savdhaan dikhta hai par aakhri jodi ko kabhi nahi milata. `3 4 4` `3 4 4` hi rehta hai. **Seekh: loop tab tak chalna chahiye jab tak milaane ke liye ek slip ho, aur wo hai `nxt[cur] != 0`, isse zyada kuch nahi.**

**Galat mod 4: kram ko nazarandaaz karna.** Brute force section ka "pehle kahin dekha?" scan sahi hai, par `O(n^2)` hai. **Seekh: jab input ek kram ka vaada kare, to poochho ki wo tumhe kya chhodne deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `cur` `head` se shuru hota hai, aur kya ye surakshit hai? Haan, upar wali slip kabhi nahi hat-ti.
- Kya loop ki shart `nxt[cur] != 0` hai, taaki aakhri jodi jaanchi jaaye? Haan.
- Hatane ke baad kya `cur` rukta hai? Haan. Naye token ke baad kya wo `after` par jaata hai? Haan.
- Kya hum `int` values milate hain, objects nahi? Haan.
- Kya hum pehle ginti wali line print karte hain, phir tokens? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har frame `cur` ke neeche ki ek slip hai, ya to alag ki gayi (`cur` rukta hai) ya rakhi gayi (`cur` hilta hai).

[[visual:slips-dry-run]]

### Time complexity kya hai?

Loop ka har round ya to `cur` ke neeche wali slip hatata hai ya `cur` ko ek neeche le jaata hai. Ek slip ek baar hat sakti hai ya ek baar paar ho sakti hai, to `n` slips ki spike zyada se zyada `n - 1` rounds leti hai. Time complexity har spike ke liye `O(n)` hai aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`. Scan wala idea `O(n^2)` tha.

### Space complexity kya hai?

Hum `cur`, `after` aur counter use karte hain. Ye `O(1)` extra space hai. Brute force ko `n` tak tokens ki ek list chahiye thi.

### Dilchasp observations

- Ginti ko `n` minus bachi slips ki sankhya se bhi nikaala ja sakta hai, par loop ke andar ginna kuch kharch nahi karta aur khud ko jaanchta hai: dono numbers barabar hone chahiye.
- Hataayi slip abhi bhi apna purana `next` rakhti hai. Koi uski taraf point nahi karta, to wo koi nuksaan nahi karti. Asli C++ nodes ke saath tum `after->next` padhoge aur phir `delete after`.
- Wahi loop kisi bhi aisi list se dohraav hatata hai jisme barabar values **group** me hon, sorted ho ya nahi. Sort karna grouping ka vaada karne ka bas ek tareeka hai.
- Agar list sorted na hoti, to dekhe gaye tokens ka ek set (extra memory) ya dheema scan chahiye hota. Sorted kram tumhe isi sauda se bachata hai.
- Loop kabhi peeche nahi dekhta. Har faisla sirf `cur` aur uske theek neeche wali slip use karta hai, isi liye ek pass aur do variables kaafi hain.
- Bina kisi dohraav wali spike par loop `n - 1` comparisons karta hai aur koi link nahi badalta; jis spike me har token same hai, us par wo `n - 1` hatane karta hai aur `cur` kabhi nahi hilta. Dono phir bhi `O(n)` hain.
- Yahan koi dummy nahi hai, aur zaroorat bhi nahi, kyunki pehla node hamesha rehta hai. Ise value se delete karne se milao, jahan head ja sakta hai aur dummy apni jagah kamaata hai.

### Aam galtiyan

- Hatane ke baad `cur` hilana, to token ki teesri copy bach jaati hai.
- Java me `Integer` objects ko `==` se milana.
- Aakhri jodi se pehle loop rok dena.
- Hataayi slips ki jagah bachi slips ginna.
- Tokens ki jagah slip labels print karna.
- Har slip ke liye poori rakhi list me dhoondhna, jo bahut dheema hai.

### Brute force se milaan

Naye-tokens-copy-karo wala brute force stress test ka perfect saathi hai. Ek hi token ke lambe runs wali chhoti spikes banao, aisi spikes jinme har token same ho, aisi spikes jinke aakhri do tokens barabar hon, aur `127` se upar ke tokens wali spikes. "Aage badhna" wale bug ko teen ka run chahiye, "jaldi rukna" wale bug ko neeche ek jodi, aur `Integer` wale bug ko `127` se upar koi bhi dohraav. Dono output lines milao, sirf ginti nahi. Ek program sahi tokens galat ginti ke saath print kar sakta hai (usne bachi slips gini) ya sahi ginti galat tokens ke saath (usne galat copy hataayi), aur har check akela inme se ek ko chook jaata. Aakhir me, `5 · 10^4` alag tokens wali ek spike par dheema scan aur tez loop dono chalao aur time naapo: wo farak hi sorted kram use karne ka poora matlab hai.

### Hamare tests kin edge cases ko jaanchte hain

Ek slip, do barabar slips, do alag slips, lagaataar teen barabar, sirf neeche ek dohraav, sirf upar ek dohraav, `128` se chhote tokens, har token theek do baar, har token same (`49999` hat-ti hain), `5 · 10^4` alag tokens (kuch nahi hat-ta, aur dheeme scan ke liye `anti` test), aur ek input me hazaaron chhoti spikes.

### Interview follow-ups

- "Har wo slip hatao jiska token dohraata hai, sirf ek baar aane wale tokens rakho." Ab dohre block ki pehli slip bhi jaani chahiye, to head badal sakta hai. Ek dummy use karo, aur barabar tokens ke poore blocks chhod do.
- "Har token ki zyada se zyada do slips rakho." Abhi ke block ki lambai gino, aur slip tabhi alag karo jab block me pehle se do hon.
- "List sorted nahi hai." Pehle se rakhe tokens ka ek hash set use karo: `O(n)` time par `O(n)` extra memory.
- "Ise recursion se karo." Pehle head ke neeche ki list saaf karo, phir head ko uske naye next node se milao aur tokens mel khaayein to us node ko alag karo. Ye chhota hai, par iski gehraai `n` hai, jo kuch languages me `5 · 10^4` slips ke liye bahut gehri hai.

**Seekh: sorted list me dohraav hamesha apne jodidaar ke theek bagal me hota hai, to har node ko apne pehle wale se milao, ek link badal kar alag karo, aur hatane ke baad ruko.**
