## Samasya

**Dibbon ka dher sirf upar se badalta hai: `add w` ek dibba upar rakhta hai aur `sell` upar wala dibba le leta hai. `light` ka jawab do, dher ka sabse halka wazan aur kitne dibbon ka wo wazan hai, O(1) me.**

```text
Input      Output
11         3 1
add 5      3 2
add 3      3
light      3 1
add 3      3
light      5 1
sell       5
light      EMPTY
sell
light
sell
sell
```

5 aur 3 ke baad sabse halka 3 hai, ek baar. Doosra 3 ginti ko 2 kar deta hai. Dono 3 bechne par sabse halka wapas 5 ho jaata hai. Aakhri `sell` ko koi dibba nahi milta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ye hain: "agar do dibbon ka sabse halka wazan ek jaisa ho to?" (sabko gino), "agar dher khaali ho to?" (`EMPTY` print karo), aur "`light` kitna tez hona chahiye?" (O(1), dher par chalna nahi).

Chalo statement ko uske **key hisson** me todte hain:

- Dher ek **stack** hai: sirf upar wala dibba add ya liya ja sakta hai.
- `light` **do** numbers maangta hai: sabse chhota wazan, aur us wazan wale **dibbon ki ginti**.
- `sell` ke baad jawab **chhote** dher ke liye sahi hona chahiye. Agar sabse halka dibba bika, to ek purana, bhaari sabse halka wazan wapas aana chahiye.
- Har command **O(1)** hona chahiye.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain jise hum bharenge:

```cpp
void addBox(int w);              // put a box on top
int sellBox();                   // weight of the top box, or -1
pair<int, int> lightest();       // {lightest weight, count}, or {-1, 0}
```

Har line abhi nahi pata. Par ye pata hai ki `lightest` ek tay ginti se zyada values nahi dekh sakta.

### Input ke baare me sawaal

- Kya wazan dohra sakta hai? **Haan**, aksar. Ginti isi wajah se hai.
- Kya khaali dher par `sell` ya `light` aa sakta hai? **Haan**, pehle command ke roop me bhi.
- Dher kitna ooncha ho sakta hai? **`5 · 10^4` dibbon tak.**
- Kya dher khaali hokar phir badh sakta hai? **Haan**, kai baar.

### Output ke baare me sawaal

- Kya `add` kuch print karta hai? **Nahi.**
- `light` kya print karta hai? **Do numbers**, sabse halka wazan aur uski ginti, beech me ek space.
- Khaali dher par `sell` aur `light` kya print karte hain? **`EMPTY`.**

### `light` ko asal me kya jaanna hai?

Chalo sochte hain ki jawab kis jaankari par nirbhar hai. `light` ka jawab dher ke **har** dibbe par nirbhar hai, sirf upar wale par nahi. To pehli nazar me lagta hai ki har dibba dekhna padega. Raasta ye dekhne me hai ki wo jaankari **kab** badal sakti hai. Top ke neeche ka dibba na bik sakta hai, na apna wazan badal sakta hai, na hil sakta hai. Dher ke saath sirf do cheezein hoti hain: upar ek dibba aata hai, ya upar wala dibba chala jaata hai. Agar hum aisa jawab rakhein jo dher "is dibbe tak" ke liye sahi tha, to wo tab tak sahi rehta hai jab tak ye dibba bik na jaaye. Ye poori samasya ka, aur har "summary wale stack" design ka, key idea hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Hum dher neeche se upar likhte hain.

```text
add 2, add 9, add 1, light, sell, light   ->  1 1, 1, 2 1
```

**Kyun ye example?** Sabse halka dibba upar hai aur bik jaata hai. Uske baad jawab **purana** sabse halka wazan 2 hona chahiye. Hum jo bhi rakhein, usse pichhle jawab par wapas jaana mumkin hona chahiye.

```text
add 4, add 4, add 4, light, sell, light, sell, light   ->  4 3, 4, 4 2, 4, 4 1
```

**Kyun ye example?** Sirf barabar wazan. Sabse halka wazan kabhi nahi badalta, par uski ginti 3, 2, 1 chalti hai. Jo plan sirf "sabse halka wazan" rakhta hai wo iska jawab nahi de sakta.

```text
add 3, add 5, add 3, sell, light   ->  3, 3 1
```

**Kyun ye example?** Dono 3 ek doosre ke paas nahi hain; beech me ek 5 hai. Ginti sell se pehle 2 aur uske baad 1 honi chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme naya sabse halka, ek barabari, aur ek sell hai jo purana sabse halka wapas laata hai.

Kuch observations:

- Dher sirf **upar** se badalta hai. To jab tak koi dibba dher me hai, uske **neeche** ka har dibba bilkul waisa hi rehta hai.
- Matlab "is dibbe aur iske neeche ke saare dibbon me sabse halka wazan" tab tak **tay** hai jab tak ye dibba rehta hai. Hum ise **ek baar** nikaal sakte hain, jab dibba add ho.
- Yahi baat "inme se kitne dibbon ka wo wazan hai" ke liye bhi sach hai.
- Aur jab upar wala dibba bikta hai, neeche wala dibba top ban jaata hai, aur uski rakhi values naye dher ke liye bilkul sahi hain, kyunki naya dher **hai hi** "wo dibba aur uske neeche sab kuch".

### Brute force

Sirf wazan rakho. `light` ke liye poore dher par chalo:

```python
m, c = pile[0], 0
for w in pile:
    if w < m:
        m, c = w, 1
    elif w == m:
        c += 1
```

Ye sahi hai. Par `n` dibbon ke dher par har `light` `O(n)` leta hai. Hamare tests `2.5 · 10^4` dibbon ka dher banate hain aur phir `2.5 · 10^4` baar `light` poochhte hain. Ye lagbhag `6 · 10^8` steps hain, Python me bahut dheema aur har language me barbaadi.

Brute force kya barbaad karta hai? Do `light` commands ke beech aksar top ke neeche kuch nahi badla, phir bhi hum har dibba dobara dekhte hain.

### Optimal

Har dibbe ke saath **teen** values rakho, teen parallel stacks me:

- `wts[i]`: dibbe `i` ka wazan;
- `mins[i]`: dibbe `0 … i` me sabse halka wazan;
- `cnts[i]`: dibbe `0 … i` me se kitno ka wo sabse halka wazan hai.

Jab hum wazan `w` ka dibba **add** karte hain, hume sirf top entry chahiye (theek neeche wala dibba):

- dher khaali hai, ya `w < mins[top]`: naya dibba naya sabse halka hai, akela. `(w, w, 1)` rakho.
- `w == mins[top]`: barabari. `(w, w, cnts[top] + 1)` rakho.
- `w > mins[top]`: kuch nahi badalta. `(w, mins[top], cnts[top])` rakho.

Jab hum **sell** karte hain, teeno stacks pop karo. Aur kuch nahi: naye top ke paas pehle se sahi values hain.

**light** ke liye `mins[top]` aur `cnts[top]` padho.

```python
def add_box(w):
    if not wts or w < mins[-1]:
        mn, cnt = w, 1
    elif w == mins[-1]:
        mn, cnt = w, cnts[-1] + 1
    else:
        mn, cnt = mins[-1], cnts[-1]
    wts.append(w)
    mins.append(mn)
    cnts.append(cnt)
```

Chalo pehla sample haath se chalate hain. Har entry `(w, mn, cnt)` likhi hai, neeche se upar.

```text
add 5    pile empty          -> push (5, 5, 1)    pile: (5,5,1)
add 3    3 < 5               -> push (3, 3, 1)    pile: (5,5,1) (3,3,1)
light    top says 3, 1                            print 3 1
add 3    3 == 3              -> push (3, 3, 2)    pile: (5,5,1) (3,3,1) (3,3,2)
light    top says 3, 2                            print 3 2
sell     pop (3,3,2)                              print 3
light    top (3,3,1) says 3, 1                    print 3 1
sell     pop (3,3,1)                              print 3
light    top (5,5,1) says 5, 1                    print 5 1
sell     pop (5,5,1)                              print 5
sell     pile empty                               print EMPTY
```

Aakhri se pehle wala `light` dekho. Sabse halka dibba bik gaya, aur humne naya sabse halka nahi dhoondha. Entry `(5, 5, 1)` ne use bilkul pehle command se rakha hua tha.

#### Rakhi values sahi kyun rehti hain

Koi bhi entry `i` lo. Uski values dibbe `0 … i` ko batati hain. Wo dibbe tabhi badalte hain jab unme se koi bike, aur dibba `i` apne neeche ke kisi bhi dibbe se pehle bikta hai. To jab tak entry `i` hai, uski values theek un dibbon ko batati hain jinke liye wo bani thi. Jab entry `i` top hai, dibbe `0 … i` hi poora dher hain, to top entry poore dher ke liye `light` ka jawab deti hai. Hume bas itna hi chahiye.

#### Ginti ka niyam sahi kyun hai

Jab dibba `w` entry `t` ke upar add hota hai:

- Agar `w < mins[t]`, neeche koi dibba `w` jitna halka nahi, to `w` sabse halka hai aur ek baar hai.
- Agar `w == mins[t]`, neeche us wazan ke `cnts[t]` dibbe hain, aur naya dibba ek aur hai.
- Agar `w > mins[t]`, naya dibba sabse halke wazan ya uski ginti ko nahi chhoota.

#### Doosra sample, trace kiya hua

Doosra sample khaali dher par `light` se shuru hota hai aur isme sabse halka wazan teen baar hai, copies ke beech ek bhaari dibba ke saath.

```text
light    pile empty                               print EMPTY
add 8    pile empty          -> push (8, 8, 1)
add 2    2 < 8               -> push (2, 2, 1)
add 9    9 > 2               -> push (9, 2, 1)
add 2    2 == 2              -> push (2, 2, 2)
add 2    2 == 2              -> push (2, 2, 3)
light    top says 2, 3                            print 2 3
sell     pop (2,2,3)                              print 2
sell     pop (2,2,2)                              print 2
light    top (9,2,1) says 2, 1                    print 2 1
sell     pop (9,2,1)                              print 9
light    top (2,2,1) says 2, 1                    print 2 1
sell     pop (2,2,1)                              print 2
light    top (8,8,1) says 8, 1                    print 8 1
```

Do baatein dekho. Pehli, wazan 9 wala dibba `(9, 2, 1)` rakhta hai: wo khud halka nahi, par use **yaad** hai ki uske neeche wazan 2 ka ek dibba hai. Doosri, 9 bechne se jawab me kuch nahi badalta, aur rakhi values ye bina kisi khoj ke dikha deti hain.

#### Memory bachane wala version

Zyadatar dibbe sabse halka wazan nahi badalte. Hum ek doosra stack sirf un palon ke liye rakh sakte hain jab wo badalta hai, har entry me ek ginti ke saath:

```python
def add_box(w):
    wts.append(w)
    if not lo or w < lo[-1][0]:
        lo.append([w, 1])
    elif w == lo[-1][0]:
        lo[-1][1] += 1


def sell_box():
    w = wts.pop()
    if w == lo[-1][0]:
        lo[-1][1] -= 1
        if lo[-1][1] == 0:
            lo.pop()
    return w
```

`light` `lo[-1]` padhta hai. Ye ab bhi har command ke liye O(1) hai. Keemat hai zyada dhyan: barabari ginti badhaye, us wazan ki har sell par ginti ghate, aur entry tabhi jaaye jab ginti 0 ho. Hamara main solution har dibbe ke liye teen values rakhta hai kyunki usme aise special cases nahi hain, aur uska trace padhna aasaan hai.

### Galat mod jo dekhne layak hain

**Poore dher ke liye ek sabse halka wazan.** `curMin` aur `cnt` rakho. `add` par unhe update karo; wazan `curMin` wale dibbe ki `sell` par `cnt--` karo. Tab tak theek jab tak `cnt` 0 na ho: tab sabse halka dibba chala gaya, aur program ko pata hi nahi ki agla sabse halka kaunsa hai. `add 2, add 9, add 1, sell, light` ke saath wo abhi bhi `1` print karta hai (ginti 0 ke saath), par jawab `2 1` hai. **Seekh: ek variable sirf vartamaan yaad rakhta hai; jawabon ka stack ateet yaad rakhta hai, aur pop ateet me wapas le jaata hai.**

**Strict `<` wala minimums ka doosra stack.** Lesson ka doosra design ek `mins` stack rakhta hai aur `w` tabhi push karta hai jab wo top se chhota ho. Barabari me dohraaya gaya sabse halka wazan tab sirf ek baar push hota hai, to do 3 me se ek bikne ke baad stack doosre ko bhool jaata hai. Is bug ka ginti wala roop bhi wahi hai: barabari ko nayi entry banani chahiye, ya ginti badhani chahiye.

**Ginti jo kabhi ghatti nahi.** Upar ke memory bachane wale version me aam fisalan hai ki us wazan ka dibba bikte hi `lo` entry pop kar dena. Wazan 3 ke do dibbon ke saath, pehli sell tab 3 ko poora hata degi, aur `light` agla bhaari wazan batayega jabki dher me abhi bhi ek 3 hai. **Seekh: har barabari ko ek-ek karke undo karna chahiye, usi order me jisme wo add hui thi.**

**Khaali dher se bechna.** C++ me khaali container par `back()` ya `top()` **undefined behaviour** hai. Java me khaali deque par `ArrayDeque.pop()` `NoSuchElementException` phenkta hai. Pehla command hi `sell` ho sakta hai. **Seekh: har pop aur top par har nazar se pehle `empty()` check karo.**

> **Note:** Tum min stack ko teen arrays ki jagah pairs `(value, min so far)` se likha bhi dekh sakte ho. Idea wahi hai. Yahan hum teen arrays lete hain kyunki tab har ek saadha integer array hai, jo har language me tez hai aur banane me aasaan.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `add` sirf **top** entry dekhta hai? Haan.
- Kya **barabari** `cnt + 1` se aur **naya sabse halka** `cnt = 1` se sambhla hai? Haan.
- Kya `sell` **teeno** stacks ek saath pop karta hai? Haan.
- Kya `sell` aur `light` pehle **khaali** dher check karte hain? Haan.
- Kya wazan `int` me aate hain? Haan, zyada se zyada `10^9`, aur ginti zyada se zyada `5 · 10^4`.

C++ me teeno stacks `vector<int>` hain; Java aur C me ye size `5 · 10^4` ke saadhe `int` arrays hain ek saajhe `sz` ke saath; Python aur JavaScript me lists hain. `lightest` C++ me pair lautata hai, Java me `int[]` ya `null`, aur C me do pointers ke zariye likhta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: har `add` ek entry likhta hai, aur har `light` sirf top wali padhta hai.

[[visual:laddoo-lightest-dry-run]]

### Time complexity kya hai?

`add` ek comparison aur teen push karta hai, `sell` teen pop karta hai, aur `light` do reads. Har command `O(1)` hai, to saare commands ke liye Time complexity `O(q)` hai.

### Space complexity kya hai?

Har dibbe ke teen numbers, to `n` dibbon ke dher ke liye `O(n)`, zyada se zyada `3 · 5 · 10^4` integers.

### Dilchasp observations

- Hum thodi memory dekar bahut time bachate hain: har dibbe ke ek ki jagah teen numbers, aur har `light` `O(n)` se `O(1)` par aa jaata hai.
- Yahi trick dibbon ki kisi bhi neeche se top tak ki "summary" ke liye chalti hai jo neeche ki summary aur ek naye dibbe se ban sake: sabse bhaari wazan, kul wazan, 500 grams se upar ke dibbon ki ginti.
- Ye queue ke liye **nahi** chalti, jahan dibbe neeche se jaate hain. Tab entry ke neeche ke dibbe badalte hain, aur rakhi summary purani pad jaati hai.
- `mins` array neeche se upar kabhi nahi badhta. Dher badhne par sabse halka wazan sirf waisa reh sakta hai ya ghat sakta hai.
- Sabse halke se bhaari dibba bas neeche wali entry copy kar leta hai. Jis dher ka sabse neeche wala dibba sabse halka hai aur koi barabari nahi, uske upar ki har entry same `(mn, cnt)` rakhti hai, aur ye theek hai: har entry sirf ek doosri entry se banti hai.
- Bechna sabse sasta command hai. Ye kuch nahi sochta, kyunki saara sochna dibba add karte waqt ho gaya tha. Ye "push ke waqt keemat chukao" pattern is module me aage monotonic stacks me wapas aata hai.

### Ek bada sanity check

Code par bharosa karne se pehle kisi bhi trace par ek gun haath se jaanch lena achha hai: `mins` ko neeche se upar padho, values kabhi badhti nahi, aur `cnts` theek wahin 1 se dobara shuru hota hai jahan `mins` girta hai. Doosre sample me `mins` hai `8, 2, 2, 2, 2` aur `cnts` hai `1, 1, 1, 2, 3`: 8 se 2 ki giraavat ginti dobara shuru karti hai, 9 use copy karta hai, aur har barabari ek jodti hai. Agar tumhara trace ye pattern todta hai, to add ke niyam me bug hai.

### Aam galtiyan

- Ek global minimum: sell ke baad wo wapas nahi aa sakta.
- Barabari ko nazarandaaz karna: jab do dibbe sabse halka wazan share karein tab ginti 1 print karna.
- `w < mn` par ginti ko 1 karne ki jagah copy karna.
- Sirf `wts` pop karna aur `mins` aur `cnts` bhool jaana, jisse teeno stacks bemel ho jaate hain.
- `light` me dher scan karna.
- Khaali dher pop karna.

### Tests har galat idea ko kaise pakadte hain

- **Scan** `tall` test me fail hota hai: `2.5 · 10^4` adds, phir `2.5 · 10^4` lights.
- **Global minimum** tabhi fail hota hai jab sabse halka dibba bike aur bhaari dibbe rahein, jo `drain` tests bahut saari barabariyon ke saath baar-baar karte hain.
- **Bina check wala sell** bilkul pehle minimal test par fail hota hai, ek akela `sell`.

### Hamare tests kaunse edge cases jaanchte hain

Khaali dher par `sell` aur `light`, ek dibba, sirf barabariyan, upar sabse halka dibba jo bikta hai, girte wazan jisse har sell jawab badle, beech me bhaari dibbe wali barabariyan, dher jo khaali hokar phir badhta hai, sabse bada wazan `10^9`, aur `5 · 10^4` commands.

### Interview follow-ups

- "Sabse bhaari dibba bhi batao." `maxs` aur uski ginti jodo, isi tarah bani hui.
- "Kam memory me karo." Doosre stack par tabhi push karo jab sabse halka wazan badle, aur ginti us stack ki entry me rakho. Tab zyadatar dibbe ek number lete hain.
- "Ab dibbe neeche se bikte hain (queue)." Queue ko do stacks se banao, har ek ki apni summaries ke saath; jawab dono ke tops ko jodta hai.
- "`light k` support karo: sirf upar ke `k` dibbon me sabse halka wazan." Rakhi values dibbon ko **neeche** se upar batati hain, to yahan madad nahi karti. Is sawaal ko alag structure chahiye, jo tum sparse tables aur segment trees ke saath dekhoge.
- "Agar dibba dher me kahin se bhi bik sake to?" Tab ye stack nahi raha. Balanced search tree ya lazy deletion wala heap sabse halka wazan `O(log n)` me rakhta hai.

**Reflection: stack apne top ke neeche kabhi nahi badalta, to neeche ke hisse ke baare me kuch bhi ek baar nikaal kar rakha ja sakta hai. Kul ek jawab ki jagah har level ka ek jawab yaad rakhna hi `pop` ko muft me sahi jawab par wapas le jaata hai.**
