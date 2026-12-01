## Samasya

**Books ki shelf ek chain hai: `h` pehli book hai aur `next[i]` book `i` ke theek baad wali book (`0` = koi nahi). Shelf ko aage se `k` ke groups me kaato, har poore group ko relink karke palto, chhote aakhri group ko waisa hi chhodo, aur nayi shelf print karo.**

```text
Input                 Output
2                     1 7 4 2 6 3 5
7 3 4                 1 2
3 5 6 7 0 2 1
2 2 2
0 1
```

Pehli shelf `4 7 1 3 6 2 5` hai. `k = 3` ke saath groups `4 7 1`, `3 6 2` aur `5` hain. Dono poore groups palat kar `1 7 4` aur `2 6 3` bante hain. Aakhri group me ek book hai, 3 se kam, to wo waisa hi rehta hai. Doosri shelf `2 1` hai `k = 2` ke saath: ek poora group, jo palat kar `1 2` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle aakhri hisse ke baare me poochho: "Agar aakhri group chhota ho to uska kya hota hai?" Yahan wo waisa hi rehta hai. Kuch versions me wo bhi palat-ta hai. Jawab code badal deta hai, isliye poochho.

Chalo statement ko uske **key hisson** me todte hain:

- Shelf **links ki ek chain** hai: pehle `h`, phir `next` ke baad `next`.
- Groups (statement ke dher) **aage se** kaate jaate hain, har ek me `k` books.
- **Poora** group palat-ta hai. **Chhota** aakhri group nahi hilta.
- Groups apni **jagah** rakhte hain: group 1 group 2 se pehle hi rehta hai, aur aise hi aage.
- Hume **relink** karna hai, nayi list me copy nahi.
- **Pehli book badalti hai** (jab tak `k = 1` na ho): purani `k`-vi book aage aa jaati hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int reverseInGroups(vector<int>& nxt, int head, int k) {
    // for each group from the front:
    //     if it has fewer than k books, stop
    //     turn its k arrows around
    //     join the part before it and the part after it
    // return the new front
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, front, `k`) aur bahar kya aata hai (naya front). Baaki har badlaav `nxt` ke andar hota hai.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har group me ek book hai aur kuch nahi badalta.
- Kya `k` `n` ho sakta hai? **Haan.** Tab ek hi group hai, wo poora hai, aur poori shelf palat-ti hai.
- Kya `n`, `k` ka multiple ho sakta hai? **Haan.** Tab koi chhota group nahi, aur aakhri group bhi palat-ta hai.
- Kya shelf `1, 2, 3, …` hai? **Nahi.** Jo chain kehti hai wahi hai.
- Kitna bada? **`10^4` shelves tak, kul `10^5` books.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` book numbers**, pehli book se aakhri tak.
- Kya koi book chhoot sakti hai? **Nahi.** Output ki har line me `n` numbers hain.
- Kya do jawab sahi ho sakte hain? **Nahi.** Nayi shelf poori tarah tay hai.

> **Note:** Upar ka har edge jawab ek test hai: `k = 1`, `k = n`, `n` `k` ka multiple (poora aakhri group), aur ek ya zyada books ka chhota aakhri group. "Aakhri group" ki ye do kism hi wo jagah hain jahan zyaadatar bugs rehte hain.

### Kya store karein

Input ek **array pool** hai: book `i` node `i` hai, `nxt[i]` uska arrow hai, aur `0` `null` hai. Asli nodes ke saath har book ek `Node` hai jiska ek `next` pointer hai, aur steps wahi hain.

`nxt` ka slot `0` kabhi book nahi hota. Hum use ek **dummy** ko de dete hain: pehli book se pehle khadi ek nakli book, jiska `nxt[0] = head`. Tab pehle group ke paas bhi "pehle wali book" hoti hai, aur front ke liye kabhi `if` nahi chahiye. Har walk `0` ko end maan kar wahin rukti hai, to dummy galti se kabhi nahi padha jaata.

Hume kuch naam chahiye:

- `group_prev`: current group se **pehle** wali aakhri book (shuru me dummy);
- `first`: current group ki pehli book, palatne se pehle;
- `prev`, `cur`, `after`: reversal loop ke teen pointers.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
shelf 1 2 3 4 5, k = 1         ->  1 2 3 4 5
```

**Kyun ye example?** Ek-ek ke groups kuch nahi badalte. Acche tareeke ko iske liye koi special case nahi chahiye.

```text
shelf 1 2 3 4 5 6, k = 3       ->  3 2 1 6 5 4
```

**Kyun ye example?** `n`, `k` ka multiple hai, to aakhri group poora hai aur use palatna hai. "Kya walk end tak pahunchi?" jaisa check isme galat ho jaata hai.

```text
shelf 4 7 1 3 6 2 5, k = 3     ->  1 7 4 2 6 3 5
```

**Kyun ye example?** Isme do poore groups aur ek chhota group hai. Doosre group ko pehle se jodna hai, aur chhote group ko waisa hi rehna hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Poore group ke andar ye wahi kaam hai jo pichhle chapter ka "pehle `k` ulte karo" tha: `k` arrows ghumte hain.
- Har palte group ki **do seemayein** theek karni hain: usse pehle wali book ab group ke naye pehle tak le jaaye, aur group ka naya aakhri us tak le jaaye jo group ke baad aata hai.
- Group ki purani pehli book uski nayi aakhri book banti hai. To ek group khatam hone par, wahi book agle group ki "pehle wali book" hai.
- Group ko chhoone se **pehle** pata hona chahiye ki wo poora hai. Agar pehle palto aur baad me gino, to chhota group pehle hi toot chuka hota hai.

### Brute force

Sabse seedha idea: shelf ko ek list me copy karo aur list ko blocks me kaato.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
res = []
for s in range(0, n, k):
    block = order[s:s + k]
    res += block[::-1] if len(block) == k else block
```

Ye sahi aur `O(n)` hai. Ye hamara **checker** hai. Par ye koi link nahi badalta: memory me chain pehle jaisi hai, sirf print hui shelf sahi hai. Jab samasya kehti hai "list ko groups me ulta karo", to nodes relink hone chahiye, kyunki doosra code unke pointers pakde ho sakta hai.

Ek dheema tareeka bhi hai jo relink karta hai: har group ke liye front se chal kar `k`-vi book dhoondho, use unlink karke hatao, baar baar. Har walk lambi ho sakti hai, to ye `O(n · k)` ya usse bura hai. Hume shelf par ek pass chahiye, plus har group ke liye ek chhoti walk.

Ye raha complexity check. Kya isse behtar ho sakta hai?

- `O(n)` relinks: poore group ki har book apna arrow ek baar badalti hai. Isse kam nahi badal sakte.
- Har group se pehle `k` books ginna har group par `k` steps leta hai, to kul `n` steps. Saath me ye abhi bhi `O(n)` hai.

### Optimal

Chalo ek group haath se karte hain. Shelf `4 7 1 3 6 2 5` hai, `k = 3`, aur hum dummy par khade hain: `group_prev = 0`.

**Step 1: kya group poora hai?** `nxt[group_prev]` se zyada se zyada `k` steps chalo: `4`, `7`, `1`. Humne 3 gine, aur walk `probe = 3` par ruki, jo group ke baad pehli book hai. Group poora hai.

**Step 2: arrows ghumao.** Is samasya ki ek hi trick yahan hai. "Pehle `k` ulte karo" me `prev` `0` se shuru hota tha, aur aakhir me purane pehle ko baaki se jodte the. Yahan hum `prev` ko `probe` se shuru karte hain, yani group ke baad wali book se. Tab pehla ghumav hi purane pehle ko baaki ki taraf point kara deta hai, aur peeche koi extra jod nahi chahiye.

```text
before:  [0] -> [4] -> [7] -> [1] -> [3] -> [6] -> [2] -> [5] -> 0
        dummy  first               probe
after:   [0]    [4] <- [7] <- [1]    [3] -> [6] -> [2] -> [5] -> 0
                 |                    ^
                 +--------------------+
```

**Step 3: aage ka jod.** Dummy abhi bhi `4` ki taraf point karta hai, jo purana pehla hai. Ab use `1` ki taraf point karna hai, jo nayi pehli hai, aur loop ke baad `prev` wahi hai: `nxt[group_prev] = prev`.

**Step 4: aage badho.** Purana pehla `4` ab palte group ki aakhri book hai. Wahi agle group ka "pehle wali book" hai: `group_prev = first`.

Phir hum dohraate hain. Jab ginti wali walk ko `k` se kam books milti hain, hum ruk jaate hain, aur chhote group ko kabhi chhua nahi jaata.

```python
def reverse_in_groups(nxt, head, k):
    nxt[0] = head
    group_prev = 0
    while True:
        probe = nxt[group_prev]
        count = 0
        while probe != 0 and count < k:
            probe = nxt[probe]
            count += 1
        if count < k:
            break
        first = nxt[group_prev]
        prev = probe
        cur = first
        for _ in range(k):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[group_prev] = prev
        group_prev = first
    return nxt[0]
```

Chalo sample 1 ki pehli shelf haath se chalate hain. `next[1..7] = 3 5 6 7 0 2 1`, `head = 4`, `k = 3`. Hum `nxt[0] = 4` aur `group_prev = 0` se shuru karte hain.

Group 1: walk `4, 7, 1` dekhti hai aur `probe = 3`, `count = 3` par rukti hai. To `first = 4`, `prev = 3`, `cur = 4`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      4    7                 nxt[4] = 3       4     7
2      7    1                 nxt[7] = 4       7     1
3      1    3                 nxt[1] = 7       1     3
join   -    -                 nxt[0] = 1       1     3
```

Phir `group_prev = 4`.

Group 2: walk `nxt[4] = 3` se shuru hoti hai aur `3, 6, 2` dekhti hai, `probe = 5`, `count = 3` par rukti hai. To `first = 3`, `prev = 5`, `cur = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    6                 nxt[3] = 5       3     6
2      6    2                 nxt[6] = 3       6     2
3      2    5                 nxt[2] = 6       2     5
join   -    -                 nxt[4] = 2       2     5
```

Phir `group_prev = 3`.

Group 3: walk `nxt[3] = 5` se shuru hoti hai, `5` dekhti hai, aur `count = 1` ke saath `0` tak pahunchti hai. Ye 3 se kam hai, to hum rukte hain. Book 5 abhi bhi `0` ki taraf point karti hai, pehle ki tarah.

Hum `nxt[0] = 1` lautate hain. Walk `1 → 7 → 4 → 2 → 6 → 3 → 5 → 0` hai, to hum `1 7 4 2 6 3 5` print karte hain. Match karta hai.

Doosri shelf, `2 1` `k = 2` ke saath: walk `2, 1` dekhti hai aur `count = 2` ke saath `probe = 0` tak pahunchti hai. Group poora hai. `prev` `0` se shuru hota hai, dono arrows ghumte hain (`nxt[2] = 0`, `nxt[1] = 2`), aur `nxt[0] = 1`. Agli walk `nxt[2] = 0` se shuru hoti hai aur kuch nahi ginti, to hum rukte hain. Hum `1 2` print karte hain.

> **Note:** Doosri shelf phir se dekho. Ginti wali walk `0` par khatam hui, aur group phir bhi poora tha. "Walk end tak pahunchi" ka matlab "group chhota hai" nahi hota. Sirf `count < k` ka matlab wo hai.

Ye hamesha sahi kyun hai? Har group se pehle ye vaakya sach hai: **`group_prev` se pehle ke saare poore groups palat chuke hain aur kram me jude hain, `group_prev` us khatam hisse ki aakhri book hai, aur `nxt[group_prev]` se shelf ka baaki hissa bina chhua hai.** Agar agla group chhota hai, to baaki hissa wahi chhota group hai, jise badalna nahi chahiye, to hum sahi shelf ke saath rukte hain. Agar wo poora hai, to loop uske `k` arrows ghumata hai, purana pehla aakhir me `probe` (bina chhue baaki) ki taraf point karta hai, aur `nxt[group_prev] = prev` palte group ko khatam hisse ke baad latka deta hai. `group_prev` ko purane pehle par le jaana vaakya ko phir se sach banata hai, ek group aage.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: chhote group ko bhi palatna.** Jo loop bina pehle check kiye "agle `k` tak books" palat deta hai, wo sample par `1 7 4 2 6 3 5` sirf isliye deta hai kyunki chhote group me ek book hai. Shelf `1 2 3 4 5` par `k = 3` ke saath, baaki `4 5` `5 4` ban kar aata hai, aur jawab `3 2 1 4 5` `3 2 1 5 4` ban jaata hai. **Seekh: badalne se pehle check karo; badalne ke baad check bahut der hai.**

**Galat raasta 2: aage ka jod sirf ek baar.** Kai pehli koshishein ek `newHead` variable rakhti hain, use pehle group ke liye set karti hain, aur bhool jaati hain ki har baad wale group ke paas bhi ek pehle wali book hai. Tab pichhle group ki aakhri book abhi bhi naye group ki **purani** pehli book ki taraf point karti hai, jo ab uski aakhri hai, aur beech ki books chhoot jaati hain. **Seekh: har group ki do seemayein hain, aur dono har baar theek karni hain. Dummy pehle group ko baaki jaisa bana deta hai.**

**Galat raasta 3: "walk 0 tak pahunchi, to group chhota hai".** Ye natural lagta hai, par poora aakhri group bhi `0` par khatam hota hai. `1 2 3 4 5 6` par `k = 3` ke saath ye check `4 5 6` ko bina palte chhod deta hai, aur `k = n` par kuch bhi nahi palat-ta. **Seekh: faisla ginti se karo, is se nahi ki walk kahan ruki.**

**Galat raasta 4: `group_prev` aage badhana bhoolna.** Agar `group_prev` dummy par hi rehta hai, to doosra group phir se aage "milta" hai, jo pehle se palta hua pehla group hai, aur shelf baar baar idhar udhar palat-ti hai. **Seekh: har group ke baad us book ka naam rakho jo khatam hisse ko band karta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[0]` head rakhta hai, aur `group_prev` `0` se shuru hota hai? Haan.
- Kya hum kuch bhi palatne se **pehle** `k` books ginte hain? Haan.
- Kya hum `count < k` par rukte hain, "walk `0` tak pahunchi" par nahi? Haan.
- Kya `prev` `probe` se shuru hota hai, yani group ke baad wali book se? Haan.
- Loop ke baad, kya hum `nxt[group_prev] = prev` aur phir `group_prev = first` karte hain? Haan.
- Kya hum `nxt[0]` lautate hain, purana `head` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har frame ek ghumaya hua arrow hai, ya ek group jo apne se pehle wale hisse se juda.

[[visual:shelf-dry-run]]

### Time complexity kya hai?

Har group ek ginti wali walk leta hai jo zyada se zyada `k` steps ki hai, aur agar wo poora hai, to `k` ghumav, har ek `O(1)`. Groups shelf ko ek baar dhakte hain, to saari ginti wali walks milkar zyada se zyada `n + k` steps hain, aur saare ghumav zyada se zyada `n`. Print `n` books par ek baar chalta hai. To Time complexity har shelf ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`.

### Space complexity kya hai?

Kuch variables (`group_prev`, `first`, `probe`, `count`, `prev`, `cur`, `after`): `O(1)` extra space. Dummy slot `0` use karta hai, jo pehle se tha. Brute force ko `n` books ki list chahiye thi.

### Dilchasp observations

- `k = n` par ye classic poora reversal hai, aur `probe` `0` hai, to purana pehla phir se `0` ki taraf point karta hai.
- `k = 1` par har "ghumav" `nxt[cur] = probe` set karta hai, jo wo pehle se tha. Code bina kisi `if` ke kuch nahi badalta.
- `prev` ko group ke baad wali book se shuru karna peeche ka jod hata deta hai. Aage ka jod abhi bhi chahiye, har group me ek baar.
- Ginti wali walk bekaar kaam lagti hai, par yahi baaki wale niyam ko surakshit banati hai. Ek version jo pehle palat-ta hai aur chhote group ko "wapas palat-ta" hai, wo bhi chalta hai, par chhote group ko do baar chhoota hai.
- Asli nodes ke saath core `after = cur->next; cur->next = prev; prev = cur; cur = after;` padhta hai aur dummy stack par ek asli `Node dummy; dummy.next = head;` hai.

### Aam galtiyan

- Chhote aakhri group ko palatna.
- Naya head sirf pehle group ke liye set karna, aur baad ke groups ko unse pehle wale hisse se na jodna.
- "Chhota" ka faisla ginti ke bajaye is se karna ki ginti wali walk kahan ruki.
- Har group ke baad `group_prev` ko group ke purane pehle par na le jaana.
- `prev` ko `0` se shuru karna aur phir peeche ka jod bhoolna, to pehle group ke baad sab gayab.
- Purana `head` lautana, jo ab pehle group ke andar hai, aage se `k`-va.

### Brute force se milaan

List wala brute force stress test ke liye ekdum sahi saathi hai. Shuffled shelves lo (taaki book numbers positions ka ishaara na dein), ek input me kai chhoti shelves, aur har kism ka `k`: `1`, `n`, `n` ka ek divisor aur ek non-divisor. Chhote group wala bug sirf do ya zyada ke baaki par dikhta hai, aage ke jod wala bug sirf do ya zyada poore groups par, aur "walk 0 tak pahunchi" wala bug sirf tab jab `n`, `k` ka multiple ho, to har kism aani chahiye.

### Hamare tests kaun se edge cases check karte hain

Ek book; do books `k = 1` aur `k = 2` ke saath; `k = n`; `k = n − 1`; `n` `k` ka multiple do aur teen poore groups ke saath; ulti shelf me jode aur ek book baaki; do ke baaki wali shuffled shelf; wahi shelf `k = 2, 3, 4` ke saath; ek input me `10^4` chhoti shelves; aur `10^5` books ki shelves `k = 1`, `k = n`, `k = 2`, `n` ke ek divisor aur ek non-divisor ke saath.

### Interview follow-ups

- "Chhote aakhri group ko bhi palto." Check hata do, ya rakho aur loop ko `k` ki jagah `count` rounds chalao.
- "Har doosra group palto." Wahi loop rakho, par palte group ke baad `k` books bina palte aage chalo. Ye is chapter ki ek baad wali samasya hai.
- "Recursively karo." Pehla group palto, phir baaki par function bulao aur result ko purane pehle ke baad latkao. Depth `n / k` hai, jo bade `k` ke liye theek hai par kuch languages me `k = 1` aur `n = 10^5` ke liye bahut gehri hai.
- "Ginti wali walk ke bina karo." Shuru me poori shelf ek baar gin lo, tab pata hai ki kitne poore groups hain: `n / k` (integer division).

**Seekh: k-group reversal pehle-k reversal ko dohrana hai, upar se ek niyam ke saath: palatne se pehle gino, aur har group ki dono seemayein theek karo, jo dummy aur group ke baad se shuru hone wala prev aasaan bana dete hain.**
