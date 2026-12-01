## Samasya

**Route ek chain hai: `h` pehla stop hai aur `next[i]` stop `i` ke baad wala stop (`0` = koi nahi). Stop `i` par `v[i]` dabbe hain. Har arrow ulta ghuma kar poori chain ulti karo, aur naye kram me dabbe print karo.**

```text
Input                 Output
2                     7 4 3 1 7
5 2                   9
4 7 1 7 3
4 3 5 0 1
1 1
9
0
```

Pehla route `2 → 3 → 5 → 1 → 4` hai. In stops par `7 1 3 4 7` dabbe hain. Ulta chalne par route `4 → 1 → 5 → 3 → 2` hai, to hum `7 4 3 1 7` print karte hain. Doosre route me ek stop hai, aur ek stop ulta bhi wahi stop hai: `9`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me pehle poochho: "Kya values ulti print karni hain, ya khud list ulti karni hai?" Yahan statement saaf hai. Links badalne chahiye. Copy se ulta print karna sirf hamara checker hai.

Chalo statement ko uske **key hisson** me todte hain:

- Route **links ki ek chain** hai. Ye `h` se shuru hoti hai aur `0` tak `next` ke baad `next` chalti hai.
- **Stop numbers sirf naam hain**. Stop `1` route me kahin bhi ho sakta hai.
- Har stop ek **value** rakhta hai, `v[i]`. Values dohra sakti hain, to value se stop ka naam nahi milta.
- Hume **khud chain ulti karni hai**: function ke baad naye head se links follow karne par shaam ka kram milna chahiye.
- **Head badalta hai**. Purana aakhri stop pehla stop ban jaata hai. Function ko wahi lautana hai.
- Ek input me **kai routes** hain, to ek route ka kaam tez aur saaf hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int reverseRoute(vector<int>& nxt, int head) {
    // walk the route once
    // turn each arrow to point back
    // return the new first stop
}
```

Andar kya jaata hai: links aur pehla stop. Bahar kya aata hai: naya pehla stop. Links khud `nxt` ke andar badalte hain. Values `v` kabhi nahi hilti. Stop apne dabbe rakhta hai; sirf stops ka kram badalta hai.

### Input ke baare me sawaal

- Kya route me ek stop ho sakta hai? **Haan.** Tab kuch nahi badalta.
- Kya route `1, 2, 3, …` hai? **Hamesha nahi.** Jo chain kehti hai wahi hai.
- Kya do stops par barabar dabbe ho sakte hain? **Haan.**
- Kul kitne stops? **Saare routes me zyada se zyada `5 · 10^4`, `10^4` routes tak.**
- Value kitni badi? **`10^6` tak.** Ye `int` me aa jaati hai.

### Output ke baare me sawaal

- Har line me kitne numbers? **Theek `n`**, har stop ka ek.
- Kya print karna hai, stop numbers ya dabbe? **Dabbe**, har stop ka `v[i]`.
- Kya do outputs sahi ho sakte hain? **Nahi.** Shaam ka kram tay hai.

> **Note:** Upar ka har jawab ek test hai jo hum likhenge: ek stop, aisa route jo `1, 2, 3, …` nahi hai, barabar values, aur ek input me kai routes. Statement padhte hue hi tests likho.

### Kya store karein

Input ek **array pool** hai. Stop `i` node `i` hai. `nxt[i]` uska arrow hai, `v[i]` uska data hai, aur `0` `null` hai. Asli nodes ke saath har stop ek `Node` hai jisme ek value aur ek `next` pointer hai, aur code wahi hai, bas `nxt[cur]` ki jagah `cur->next`.

Hume teen chalte naam chahiye. Ye lesson wala loop hai:

- `cur`: wo stop jiska arrow hum abhi ghuma rahe hain;
- `prev`: subah ke kram me `cur` se theek pehle wala stop, jiski taraf ab `cur` ko point karna hai;
- `after`: subah ke kram me `cur` ke theek baad wala stop, arrow ghumne se pehle save kiya hua.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
route 1, values 9                 ->  9
```

**Kyun ye example?** Ek stop. Loop ek baar chalta hai, akela arrow `0` ki taraf ghumata hai, aur wahi stop lautata hai. Hamare tareeke ko yahan koi special case nahi chahiye.

```text
route 1 -> 2 -> 3 -> 4, values 6 8 6 2   ->  2 6 8 6
```

**Kyun ye example?** Ye seedha route hai, wo case jo zyaadatar log sochte hain. Isme value `6` do baar hai, to hum value se stop nahi dhoondh sakte. Ek galat tareeka jo links ko nazarandaaz karke stops ko `n` se `1` tak padhta hai, ise kismat se sahi kar deta hai, to hume yahan testing nahi rokni.

```text
route 2 -> 3 -> 5 -> 1 -> 4, values 7 1 3 4 7   ->  7 4 3 1 7
```

**Kyun ye example?** Ye sample 1 ka pehla route hai. Stops shuffled hain, to stop numbers kram ke baare me kuch nahi batate. Stops ko `5` se `1` tak padhna `3 7 1 7 4` print karta, jo galat hai. Haath se chalane ke liye hum yahi route lenge.

Kuch observations:

- Shaam ko, agar subah stop `b` stop `a` ke theek baad aaya tha, to ab `a` `b` ke theek baad aata hai. To arrow `a → b` ko `b → a` banna hai. **Har** arrow ghumta hai.
- Subah ke pehle stop ke pehle koi nahi. Ghumne ke baad wo aakhri stop hai, to uska arrow `0` ki taraf point karna chahiye.
- Subah ka aakhri stop `0` ki taraf point karta tha. Ghumne ke baad wo pehla stop hai: naya head.
- Har arrow ek baar ghumta hai, aur har ghumaav `O(1)` hai. To `n` ghumaav ka ek pass kaafi hai.

### Brute force

Zyaadatar logon ka pehla idea: values ko ek list me copy karo, phir list ko aakhir se print karo.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
print(*order[::-1])
```

Ye sahi aur `O(n)` hai. Ise hum apna **checker** rakhte hain. Par ye koi link nahi badalta. Memory me chain abhi bhi subah ka route hai. Agar koi doosra code ab head se route par chale, to use abhi bhi subah ka kram dikhega. Kaam kehta hai "route ulta karo", to khud links badalne chahiye.

Doosra idea **stack** use karta hai: chalte hue har stop push karo, phir unhe pop karo aur har pop hue stop ko agle pop hue stop se jodo. Ye relink karta hai, aur sahi hai. Par ye saare `n` stops store karta hai, jo `O(n)` extra memory hai. Arrows me pehle se hi saari zaroori jaankari hai, to hum isse behtar kar sakte hain.

Teesra idea, links ki jagah **values** adla-badli karna: pehle aur aakhri stop ka `v` swap karo, phir doosre aur doosre-aakhri ka, aur aise hi aage. Bahar se print hui values ulti dikhti hain. Par singly linked chain me "doosra-aakhri stop" dhoondhne ke liye head se phir chalna padta hai, to har swap ek walk maangta hai, aur poora kaam `O(n^2)` hai. Saath hi, stops apne dabbe nahi rakhte: stop `2` ab stop `4` ke dabbe apne bata raha hoga. Asli code me node ko aksar doosre pointers bhi pakde hote hain, aur un pointers ko ab galat data dikhega.

Ab complexity ki jaanch. Kya hum inse behtar kar sakte hain?

- `n` me se har arrow ko doosri taraf point karna hai, to hum `n` se kam badlaav nahi kar sakte. `O(n)` time sabse accha mumkin hai.
- `cur` ka arrow ghumane ke liye hume uske pehle wala stop (point karne ke liye) aur uske baad wala stop (aage badhne ke liye) chahiye. Agar dono variables me rakhein, to sirf `O(1)` extra memory chahiye.

### Optimal

Chalo haath se ek arrow ghumate hain. Route `2 → 3 → 5 → 1 → 4` hai, aur stop 2 ka arrow hum ghuma chuke hain. Ab `prev = 2` aur `cur = 3`.

```text
before:  0 <- [2]    [3] -> [5] -> [1] -> [4] -> 0
               prev   cur
after:   0 <- [2] <- [3]    [5] -> [1] -> [4] -> 0
                      prev   cur
```

Chaar lines ye karti hain, isi kram me:

1. `after = nxt[cur]`: stop 5 yaad rakho, kyunki agli line uska akela arrow mita deti hai.
2. `nxt[cur] = prev`: stop 3 ab wapas stop 2 ki taraf point karta hai.
3. `prev = cur`: stop 3 ab ulte hisse ka sira hai.
4. `cur = after`: stop 5 par aage badho.

Lines ka kram maayne rakhta hai. Agar line 2 pehle chalti, to `nxt[3]` pehle se 2 hota, aur `after = nxt[cur]` 2 padhta. Hum ulte hisse me peeche chal padte, aur stops 5, 1 aur 4 kho jaate. Ye lesson ka niyam hai: **overwrite karne se pehle padho**.

Lines 3 aur 4 ka bhi kram hai. Agar hum pehle `cur = after` likhte, to `prev = cur` `prev` ko `after` ke barabar bana deta, aur agla round stop 5 ko khud ki taraf point kara deta.

Jab `cur` `0` ho jaata hai, har arrow ghum chuka hai. Tab `prev` subah ka aakhri stop hai, jo ab pehla hai. To hum `prev` lautate hain.

```python
def reverse_route(nxt, head):
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev
```

Chalo sample 1 ka pehla route haath se chalate hain. `next[1..5] = 4 3 5 0 1`, `head = 2`, to subah ka route `2 3 5 1 4` hai.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      2    3                 nxt[2] = 0       2     3
2      3    5                 nxt[3] = 2       3     5
3      5    1                 nxt[5] = 3       5     1
4      1    4                 nxt[1] = 5       1     4
5      4    0                 nxt[4] = 1       4     0
```

Loop rukta hai kyunki `cur = 0`. Hum `prev = 4` lautate hain. Ab 4 se chalo: `4 → nxt[4] = 1 → nxt[1] = 5 → nxt[5] = 3 → nxt[3] = 2 → nxt[2] = 0`. Stops `4 1 5 3 2` hain, aur unke dabbe `v[4] = 7`, `v[1] = 4`, `v[5] = 3`, `v[3] = 1`, `v[2] = 7` hain. Hum `7 4 3 1 7` print karte hain. Ye mel khaata hai.

Doosre route me ek stop hai: `head = 1`, `next[1] = 0`.

```text
round  cur  after  turn            prev  cur
1      1    0      nxt[1] = 0      1     0
```

Ek round, `nxt[1]` `0` hi rehta hai, aur hum 1 lautate hain. Hum `9` print karte hain. Koi special case nahi chahiye tha.

Chalo sample 2 ka doosra route bhi chalate hain, seedha route `1 → 2 → 3 → 4` values `6 8 6 2` ke saath.

```text
round  cur  after  turn            prev  cur
1      1    2      nxt[1] = 0      1     2
2      2    3      nxt[2] = 1      2     3
3      3    4      nxt[3] = 2      3     4
4      4    0      nxt[4] = 3      4     0
```

Naya head 4 hai. Walk `4 3 2 1` deti hai, to hum `2 6 8 6` print karte hain.

> **Note:** Function kabhi `v` ko nahi dekhta. Ye sirf arrows badalta hai. Values apne stops ke saath muft me chalti hain. Isiliye relink karna kisi bhi data ke liye surakshit hai jo node rakhe.

Loop hamesha sahi kyun hai? Har round se pehle ye vaakya sach hai: **`prev` pehle se ulte hisse ka head hai (subah ke kram me `cur` se pehle ke saare stops, ab peeche point karte hue, `0` par khatam), aur `cur` bina chhue hisse ka head hai (subah ke route ka baaki).** Shuru me ulta hissa khaali hai (`prev = 0`) aur bina chhua hissa poora route hai (`cur = head`). Ek round theek ek stop, `cur`, ko bina chhue hisse ke aage se ulte hisse ke aage le jaata hai. Jab bina chhua hissa khaali ho jaata hai (`cur = 0`), ulte hisse me har stop hai, aur `prev` uska head hai.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: save karne se pehle ghumana.** Ek learner likhta hai `nxt[cur] = prev; prev = cur; cur = nxt[cur];`. Pehle round me `nxt[cur]` pehle se `0` hai, to `cur` `0` ban jaata hai aur loop khatam. Function purana head lautata hai, jo ab `0` ki taraf point karta hai, to sirf ek stop print hota hai. Sample 1 par ye `7 4 3 1 7` ki jagah `7` print karta hai. **Seekh: arrow chhoone se pehle `after` save karo.**

**Galat mod 2: purana head lautana.** Loop sahi hai, par function `head` lautata hai. Purana head ab aakhri stop hai, aur wo `0` ki taraf point karta hai. Sirf ek value print hoti hai. Ye tab pass hota hai jab route me ek stop ho, to lambe routes wale tests chahiye. **Seekh: reversal ke baad head wo aakhri node hai jise tumne chhua, `prev`.**

**Galat mod 3: links ko nazarandaaz karna.** Ek learner stops ko `1` se `n` tak numbered dekhta hai aur `v[n], v[n-1], …, v[1]` print karta hai. Ye sample 2 ka doosra route pass karta hai, jo sanyog se seedha hai. Ye sample 1 aur sample 2 ke pehle route par fail hota hai. **Seekh: chain me kram links me hota hai, numbering me kabhi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `prev` `0` se aur `cur` `head` se shuru hota hai? Haan.
- Kya har round arrow ghumane se pehle `after` save karta hai? Haan.
- Kya `prev` `cur` se pehle hilta hai? Haan.
- Kya loop tab rukta hai jab `cur` `0` ho, ek step pehle nahi? Haan.
- Kya hum `prev` lautate hain, aur kya `main` lautaya hua head use karta hai? Haan.
- Kya `main` har stop ka `v` print karta hai, stop number nahi? Haan.

[[code-tabs]]

Dekho function kitna chhota hai. Asli kaam chaar lines ke kram ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har frame ek ghumaya hua arrow hai; har route ka aakhri frame wo naya head dikhata hai jo function lautata hai.

[[visual:dabba-dry-run]]

### Time complexity kya hai?

Loop har stop ke liye ek baar chalta hai, aur har round chaar `O(1)` lines hai. To `n` stops ka route ulta karna `O(n)` hai. Input padhna aur jawab print karna bhi saare `n` stops par ek baar chalte hain. To time complexity har route ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Teen variables, `prev`, `cur` aur `after`: `O(1)` extra space. Input arrays khud `O(n)` lete hain, par hum unme kuch nahi jodte. Brute force aur stack wale idea dono ko `n` items ki extra list chahiye thi.

### Dilchasp observations

- Do baar ulta karne se subah ka route wapas milta hai. Agar tum shaam ke head par `reverseRoute` bulao, to subah ka head wapas milta hai. Isi tarah is chapter ki aage wali palindrome trick check ke baad list ko wapas theek karti hai.
- Loop ko kabhi `n` nahi chahiye. Ye `0` milne par rukta hai. To yahi function aisi chain par bhi chalta hai jiski lambai tumhe nahi pata.
- Har pal chain do tukdon me hai: `prev` se ulta hissa aur `cur` se bina chhua hissa. Koi stop kabhi nahi khota, kyunki us ek line ke dauraan jahan `cur` usse kat jaata hai, `after` bina chhua hissa pakde rehta hai.
- Asli pointers ke saath loop padhta hai `after = cur->next; cur->next = prev; prev = cur; cur = after;`. Java me `.next` ke saath wahi hai.
- Pichle chapter ka pehle `k` nodes ulta karna yahi loop hai jo `k` rounds ke baad ruk jaata hai, plus ek jod. Yahan jodne ko koi baaki nahi, kyunki loop aakhir tak chalta hai.

### Aam galtiyan

- `after` save kiye bina arrow ghumana.
- `prev` se pehle `cur` hilana, jisse `prev` aage kood jaata hai.
- `prev` ki jagah `head` lautana.
- Dabbon ki jagah stop numbers print karna, ya dabbe chain ki jagah index se print karna.
- Function bulana par `main` me lautaya hua head store na karna.
- Is kaam ke liye recursive version likhna. Ye chalta hai, par depth `n` hai, `5 · 10^4` frames tak. Kuch languages me ye limit ke paas hai, aur statement loop maangta hai.

### Brute force ke saath testing

Copy karke ulta print karne wala brute force stress test ka swabhavik saathi hai. Shuffled routes banao, taaki numbering koi ishaara na de, aur `1` se `3` jaisi chhoti values, taaki kai values dohrayein. Ek input me kai chhote routes daalo. Save se pehle ghumane wala bug aur purane head wala bug do ya zyada stops wale kisi bhi route par dikhte hain. Links nazarandaaz karne wala bug har us route par dikhta hai jo seedha nahi hai, to akele seedhe routes kaafi nahi.

### Hamare tests kaunse edge cases jaanchte hain

Ek stop, dono dishaon me do stops, barabar values wale do stops, seedha route, ulta route, aisa route jiska head sabse aakhri stop number hai, saari values barabar, aisi values jo dono taraf se ek jaisi padhi jaayein, sabse badi values `10^6`, ek input me `10^4` chhote routes, aur `5 · 10^4` stops ke akele routes, shuffled, seedhe aur ulte.

### Interview follow-ups

- "Ab recursion se karo." `reverse(cur)` pehle baaki ko ulta karta hai aur uska head lautata hai; phir `nxt[nxt[cur]] = cur` aur `nxt[cur] = 0`. Keemat batao: recursion depth `n` hai, to call stack `O(n)` memory leta hai.
- "Sirf jagah `l` se `r` tak ulta karo." Aage ek dummy node ke saath `l` se pehle wale stop tak chalo, ye loop `r − l + 1` rounds chalao, aur dono sire silo.
- "List badle bina shaam ka route print karo." Ulta karo, print karo, aur phir ulta karo. List waisi hi khatam hoti hai jaisi shuru hui thi, aur tumne phir bhi `O(1)` extra memory use ki.

**Reflection: chain ulti karna ek baar me ek arrow ghumana hai, to pehle agla stop save karo, `cur` se pehle `prev` hilao, aur `prev` lautao, wo aakhri stop jise tumne chhua.**
