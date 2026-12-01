## Samasya

**Queue ek chain hai: `h` sabse aage khada hai aur `next[i]` student `i` ke peeche khada hai (`0` = koi nahi). 1st aur 2nd student, 3rd aur 4th, aur aise hi aage, relink karke swap karo; bina saathi wala aakhri student rehta hai. Aage se rotiyan print karo.**

```text
Input                 Output
3                     6 2 1 4 3
5 3                   8 9 7 5
4 3 2 1 6             3
4 0 5 2 1
4 2
5 9 7 8
3 4 0 1
1 1
3
0
```

Pehli queue `3 → 5 → 1 → 4 → 2` hai, jo `2 6 4 1 3` rotiyan maangti hai. Jodiyan `(3, 5)` aur `(1, 4)` hain, aur student 2 akela bachta hai. Swap ke baad queue `5 → 3 → 4 → 1 → 2` hai, to hum `6 2 1 4 3` print karte hain. Doosri queue `2 → 4 → 1 → 3` me do poori jodiyan hain aur ye `4 → 2 → 3 → 1` ban jaati hai: `8 9 7 5`. Teesri queue me ek student hai, jo rehta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me aam follow-up line hai "aur tum values nahi badal sakte, sirf links". Yahan poori baat yahi niyam hai. Roti counts adla-badli karna sahi numbers print karta aur kuch nahi sikhata.

Chalo statement ko uske **key hisson** me todte hain:

- Queue `h` se **links ki ek chain** hai. Student numbers sirf naam hain.
- Jodiyan **aage se position** se gini jaati hain: positions 1 aur 2, 3 aur 4, aur aage.
- Har jodi me dono students **jagah badalte hain**. Jodiyan aapas me kabhi nahi milti.
- **Odd** ginti par aakhri student swap nahi hota.
- Jab bhi kam se kam do students hon, **pehla student badalta hai**.
- Hume **relink** karna hai. Value `v[i]` student `i` ke saath rehti hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int swapPairs(vector<int>& nxt, int n, int head) {
    // put a dummy in front of the head
    // while at least two students remain after the done part:
    //     swap them by changing three arrows
    // return the student who now stands first
}
```

Andar kya jaata hai: links, size, aur pehla student. Bahar kya aata hai: naya pehla student. Links `nxt` ke andar badalte hain, aur khaali slot `nxt[n + 1]` dummy ke liye khaali hai.

### Input ke baare me sawaal

- Kya queue me ek student ho sakta hai? **Haan.** Kuch nahi badalta.
- Kya `n` odd ho sakta hai? **Haan.** Aakhri student rehta hai.
- Kya queue `1, 2, 3, …` hai? **Hamesha nahi.** Links follow karo.
- Kya do students barabar rotiyan maang sakte hain? **Haan.**
- Kitna bada? **Saari queues me zyada se zyada `5 · 10^4` students, `10^4` queues tak.**

### Output ke baare me sawaal

- Har line me kitne numbers? **Theek `n`.**
- Roti counts ya student numbers? **Roti counts**, `v[i]`.
- Kya do outputs sahi ho sakte hain? **Nahi.** Nayi queue tay hai.

> **Note:** Barabar values swap ko output me adrishya bana deti hain. Kuch na karne wale code ko pakadne ke liye aisa test chahiye jisme har jodi me do alag values hon. Isiliye hamare samples aur random tests badi random values use karte hain.

### Kya store karein

Input ek **array pool** hai: student `i` node `i` hai, `nxt[i]` uska arrow, `v[i]` uska data, `0` `null` hai. Ek swap ke liye hum jodi ke aas-paas ke nodes ko naam dete hain:

- `tail`: us hisse ka aakhri student jo **pehle se ho chuka** hai. Shuru me wo dummy hai.
- `a`: jodi ka pehla student, `nxt[tail]`.
- `b`: jodi ka doosra student, `nxt[a]`.
- `after`: jodi ke baad ka pehla student, `nxt[b]`, kuch bhi badalne se pehle save kiya hua.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
queue 1 -> 2, rotis 10 20         ->  20 10
```

**Kyun ye example?** Sabse chhota asli swap. Ek jodi, uske pehle koi student nahi, uske baad koi nahi. Head student 1 se student 2 ban jaata hai, to purana head lautane wala code yahin fail ho jaata hai.

```text
queue 6 -> 5 -> 4 -> 3 -> 2 -> 1, rotis 6 5 4 3 2 1   ->  5 6 3 4 1 2
```

**Kyun ye example?** Teen poori jodiyan aur kuch nahi bachta. Doosri aur teesri jodi dono ke pehle ek student hai, to pichli jodi se is jodi me aane wala arrow theek karna padta hai. Yahi wo arrow hai jo learners bhool jaate hain.

```text
queue 3 -> 5 -> 1 -> 4 -> 2, rotis 2 6 4 1 3   ->  6 2 1 4 3
```

**Kyun ye example?** Ye odd hai, to aakhri student rehta hai, aur loop ka rukne ka niyam jaancha jaata hai. Ye shuffled bhi hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Chain `tail → a → b → after` ke andar `a` aur `b` ka swap `tail → b → a → after` par khatam hona chahiye. Teen arrows badalte hain: `tail` ka, `b` ka aur `a` ka.
- Ek swap ke baad `a` ho chuke hisse ka aakhri student hai. To agla `tail` `a` hai.
- Loop ko tab rukna hai jab `tail` ke baad do se kam students bachein: ya `nxt[tail] = 0` (koi nahi bacha) ya `nxt[nxt[tail]] = 0` (ek student bacha).
- Har swap `O(1)` hai, aur `n / 2` swaps hain, to ek pass kaafi hai.

### Brute force

Sabse saral idea: roti counts ko queue ke kram me ek list me copy karo, phir list items `0` aur `1`, `2` aur `3`, aur aage swap karo.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
for i in range(0, n - 1, 2):
    order[i], order[i + 1] = order[i + 1], order[i]
```

Ye sahi aur `O(n)` hai. Ye hamara **checker** hai. Par memory me chain nahi badli.

Ek kareebi rishtedaar: chain par chalo aur nodes ki har jodi ki **values** swap karo, `v[a]` ko `v[b]` se. Ye bhi `O(n)` hai, koi extra list nahi leta, aur sahi jawab print karta hai. Par ye kaam ka niyam todta hai. Har student ko apna roti count rakhna hai; students hilte hain, unke haath ke numbers nahi. Asli code me nodes bade records rakh sakte hain, aur program ke doosre hisse khaas nodes ke pointers pakad sakte hain. Un pointers ke peeche data idhar-udhar karna ek bug hai jo hone ka intezaar kar raha hai. Relink karna har node ko poora rakhta hai.

Ab complexity ki jaanch. Kya hum behtar kar sakte hain?

- Kram jaanne ke liye har student ko kam se kam ek baar dekhna padega. To `O(n)` time sabse kam hai.
- Har swap ko sirf chaar naam chahiye, `tail`, `a`, `b` aur `after`. Ye `O(1)` extra memory hai.

To plan hai ek pass, constant naamon ke saath.

### Optimal

Chalo haath se ek jodi swap karte hain. Queue `dummy → 3 → 5 → 1 → 4 → 2` hai, aur `tail` dummy hai.

```text
before:  [dummy] -> [3] -> [5] -> [1] -> [4] -> [2] -> 0
          tail      a      b      after
after:   [dummy] -> [5] -> [3] -> [1] -> [4] -> [2] -> 0
                    b      a      after
                           new tail
```

Teen arrows likhne se pehle padho. Pehle hum `after = nxt[b]` save karte hain, kyunki ek write `nxt[b]` badalta hai. Phir:

1. `nxt[tail] = b`: ho chuka hissa ab `b` me jaata hai.
2. `nxt[b] = a`: `b` ab `a` me jaata hai.
3. `nxt[a] = after`: `a` ab queue ke baaki hisse me jaata hai.

Phir `tail = a`, kyunki `a` ab ho chuke hisse ka aakhri student hai.

Kya teen writes ka kram maayne rakhta hai? Writes 1 aur 3 aisa kuch nahi padhte jo doosra write badalta hai, kyunki `after` pehle save hua tha. Agar humne `after` save na kiya hota, aur `nxt[b] = a` likh kar phir `nxt[a] = nxt[b]` likhte, to hum `nxt[a] = a` set kar dete: ek student khud ki taraf point karta hua, aur loop kabhi khatam na hota. **Pehle save, phir likho.**

Pehli jodi ke liye **dummy** maayne rakhta hai. Iske bina pehli jodi ka koi `tail` nahi, aur naye head `b` ko ek special case se sambhalna padta. Slot `n + 1` par dummy aur `nxt[dummy] = head` ke saath, pehli jodi baaki har jodi jaisi hai, aur aakhir me naya head `nxt[dummy]` hai.

```python
def swap_pairs(nxt, n, head):
    dummy = n + 1
    nxt[dummy] = head
    tail = dummy
    while nxt[tail] != 0 and nxt[nxt[tail]] != 0:
        a = nxt[tail]
        b = nxt[a]
        after = nxt[b]
        nxt[tail] = b
        nxt[b] = a
        nxt[a] = after
        tail = a
    return nxt[dummy]
```

Chalo sample 1 ki pehli queue haath se chalate hain. `next[1..5] = 4 0 5 2 1`, `head = 3`. Dummy `6` hai, aur `nxt[6] = 3`.

```text
swap  tail  a  b  after  writes                          new tail
1     6     3  5  1      nxt[6]=5, nxt[5]=3, nxt[3]=1    3
2     3     1  4  2      nxt[3]=4, nxt[4]=1, nxt[1]=2    1
stop  1     -  -  -      nxt[1]=2, nxt[2]=0: one left    -
```

Hum `nxt[6] = 5` lautate hain. Walk `5 → 3 → 4 → 1 → 2` hai, aur rotiyan `v[5] = 6`, `v[3] = 2`, `v[4] = 1`, `v[1] = 4`, `v[2] = 3` hain. Hum `6 2 1 4 3` print karte hain. Aakhir me akela student 2 kabhi nahi hila: usme aane wala arrow swap 2 me `nxt[1] = 2` ne likha, jo theek wahi arrow hai jo uske paas pehle tha.

Doosri queue, `2 → 4 → 1 → 3`, dummy `5`:

```text
swap  tail  a  b  after  writes                          new tail
1     5     2  4  1      nxt[5]=4, nxt[4]=2, nxt[2]=1    2
2     2     1  3  0      nxt[2]=3, nxt[3]=1, nxt[1]=0    1
stop  1     -  -  -      nxt[1]=0: nobody left           -
```

Hum 4 lautate hain, aur walk `4 → 2 → 3 → 1` `8 9 7 5` print karti hai. Teesri queue me ek student hai: `nxt[dummy] = 1` aur `nxt[1] = 0`, to loop kabhi shuru nahi hota, aur hum 1 lautate hain.

> **Note:** Loop ki shart do students jaanchti hai, `nxt[tail]` aur `nxt[nxt[tail]]`, isi kram me. Pehli jaanch doosri ki raksha karti hai: jab `nxt[tail]` `0` ho, to hume "koi nahi" ka arrow nahi maangna chahiye. Array form me `nxt[0]` maujood hai aur nuksaan nahi karta, par asli pointers ke saath ye `nullptr->next` hota, ek crash.

Ye hamesha sahi kyun hai? Har round se pehle ye vaakya sach hai: **dummy se `tail` tak ab tak ki har jodi swap ho chuki hai, aur `nxt[tail]` pehla student hai jise abhi sambhala nahi gaya, uske peeche queue ka baaki hissa bina chhua.** Ek round agle do students ko swap karta hai aur `tail` ko unke ant par le jaata hai, to vaakya sach rehta hai. Jab do se kam students bachte hain, dummy se queue hai: saari jodiyan swap, phir zyada se zyada ek student jo rehta hai. Yahi jawab hai.

Chalo examples wali even queue, `6 → 5 → 4 → 3 → 2 → 1`, bhi jaldi se jaanchte hain. Dummy `7` hai. Swap 1 me `tail = 7`, `a = 6`, `b = 5`, `after = 4` hain, aur ye `7 → 5 → 6 → 4` chhodta hai. Swap 2 me `tail = 6`, `a = 4`, `b = 3`, `after = 2` hain, aur ye `6 → 3 → 4 → 2` chhodta hai. Swap 3 me `tail = 4`, `a = 2`, `b = 1`, `after = 0` hain, aur ye `4 → 1 → 2 → 0` chhodta hai. Ab `nxt[2] = 0`, to loop ruk jaata hai aur koi nahi bachta. `nxt[7] = 5` se walk `5 6 3 4 1 2` hai, aur kyunki yahan `v[i] = i`, hum yahi print bhi karte hain. Har swap ne jodi me aane wala ek arrow likha, aur swaps 2 aur 3 me wo arrow pichli jodi ke `a` ka tha. Yahi wo arrow hai jo neeche pehla galat mod bhool jaata hai.

Ek swap ke baare me sochne ka doosra tareeka hai: ye pichli samasyaon ka reversal loop hai, jodi par theek do rounds chalaya hua, aur uske baad sub-range samasya ke do stitches. Do rounds `a → b` ko `b → a` banate hain; stitches `tail → b` aur `a → after` likhte hain. Agar tum aise likho, to wahi teen arrows milte hain, bas zyada lines me faile hue. Jodi ke liye seedha form chhota aur jaanchne me aasan hai. Bade groups ke liye loop form jeetta hai, kyunki tum `k` arrows haath se nahi likh sakte.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: jodi me aane wala arrow bhoolna.** Ek learner sirf `nxt[b] = a; nxt[a] = after;` likhta hai. Jodi ke andar kram sahi hai, par `tail` abhi bhi `a` ki taraf point karta hai. To koi `b` tak nahi le jaata, aur har `b` gayab ho jaata hai. Pehli queue par ye `2 4 3` print karta hai: sirf wo students jo apni jodi me pehle the, plus aakhri wala. **Seekh: jab tum ek node hilao, to use chhoone wale saare arrows gino, andar aane wala bhi.**

**Galat mod 2: sirf ek student jaanchna.** Loop `while (nxt[tail] != 0)` ek "jodi" tab bhi shuru kar deta hai jab ek student bacha ho. Tab `b` `0` hai, aur `nxt[tail] = b` aakhri student ko kaat deta hai. Pehli queue par ye `6 2 1 4` print karta hai. Asli pointers ke saath ye `b->next` par crash hota hai. Ye even ginti wali har queue pass karta hai. **Seekh: even aur odd dono ginti test karo. Jodi ko do nodes chahiye, to do jaancho.**

**Galat mod 3: purana head lautana.** Swaps sahi hain, par function `head` lautata hai. Purana pehla student ab doosra hai, to naya pehla student kabhi print nahi hota. Pehli queue par ye `2 1 4 3` print karta hai. **Seekh: dummy ke saath jawab hamesha `nxt[dummy]` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[dummy]` `head` ki taraf point karta hai, aur kya `tail` dummy se shuru hota hai? Haan.
- Kya loop har swap se pehle do students jaanchta hai? Haan.
- Kya teen writes se pehle `after` save hai? Haan.
- Kya teeno arrows likhe gaye: jodi me aane wala, uske andar, aur usse bahar jaane wala? Haan.
- Kya `tail` `a` par jaata hai, `b` par nahi? Haan.
- Kya hum `nxt[dummy]` lautate hain? Haan.
- Kya arrays `n + 2` lambe hain, taaki dummy fit ho? Haan.

[[code-tabs]]

Dekho function kitna chhota hai. Asli kaam teen arrows ginne aur chaar nodes ko naam dene me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har frame ek swap hui jodi hai; har queue ka aakhri frame naya pehla student dikhata hai.

[[visual:pairs-dry-run]]

### Time complexity kya hai?

Loop ka har round constant steps me do students swap karta hai, aur unke aage nikal jaata hai. Zyada se zyada `n / 2` rounds hain. To swap karna `O(n)` hai. Padhna aur print karna bhi `O(n)` hain. Time complexity har queue ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Chaar naam aur dummy ke liye ek khaali slot: `O(1)` extra space. Brute force ko `n` values ki list chahiye thi.

### Dilchasp observations

- Jodiyan swap karna `k = 2` ke groups me ulta karna hai, is niyam ke saath ki chhota aakhri group rehta hai. Is chapter ki agli samasyayein group ka size badhati hain.
- `k = 2` ke saath general teen-pointer reversal loop do rounds chalta hai. Yahan humne do rounds ko teen seedhe arrow writes ki tarah likha. Dono sahi hain; jodi ke liye seedha form padhne me aasan hai.
- Ise do baar karne se asli queue wapas milti hai. Swap khud apna undo hai.
- Dummy kabhi print nahi hota. Ye bas pehli jodi ko baaki har jodi jaisa ek `tail` deta hai.
- C++ me asli nodes ke saath tum ek `Node** link` rakh sakte ho jo us arrow ki taraf point kare jise dobara likhna hai, jo pehli jodi ke liye `&head` hai. Ye `tail` ke arrow jaisa hi kaam karta hai.

### Aam galtiyan

- Links ki jagah values swap karna.
- `nxt[tail] = b` bhoolna, jisse har doosra student gayab ho jaata hai.
- Sirf ek student jaanchna, jisse odd queue apna aakhri student kho deti hai.
- `after` save na karna, jisse ek student khud ki taraf point karta hai aur loop kabhi khatam nahi hota.
- `tail` ko `a` ki jagah `b` par le jaana, jo doosri jodi se aage galat students swap karta hai.
- `nxt[dummy]` ki jagah `head` lautana.

### Brute force ke saath testing

List-swap wala brute force stress test ka swabhavik saathi hai. Shuffled queues, even aur odd dono ginti, aur ek input me kai chhoti queues use karo. Badi random values use karo, taaki chhoota swap output me dikhe. Chhoota aane wala arrow do ya zyada students wali kisi bhi queue par dikhta hai, odd ginti wala bug sirf odd queues par, aur purane head wala bug kam se kam do students wali kisi bhi queue par.

### Hamare tests kaunse edge cases jaanchte hain

Ek student, do students, teen students (ek jodi aur ek bacha hua), chaar students, seedhi queue, ulti queue, odd aur even shuffled queue, barabar values, sabse badi values `10^6`, ek input me `10^4` chhoti queues, aur `5 · 10^4` students ki akeli queues, even aur odd.

### Interview follow-ups

- "Recursion se karo." `swap(a)`: agar `a` ya `nxt[a]` `0` hai, to `a` lautao; warna `b = nxt[a]`, `nxt[a] = swap(nxt[b])`, `nxt[b] = a`, `b` lautao. Keemat batao: depth `n / 2`.
- "Ab `k` ke groups." Jaancho ki `tail` ke baad `k` students hain, unhe loop se ulta karo, silo, aur `tail` ko group ke purane pehle student par le jao.
- "Sirf positions `p` aur `p + 1` wale students swap karo." Dummy se `tail` ko `p − 1` steps chalao, phir unhi teen writes ka ek round karo.

**Reflection: chain me padosiyon ka swap teen arrows hai, jodi me aane wala, uske andar aur usse bahar, to pehle baaki save karo, dummy use karo taaki pehli jodi special na ho, aur jaancho ki do nodes sach me hain.**
