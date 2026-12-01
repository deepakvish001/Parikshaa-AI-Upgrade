## Samasya

**Din bhar chai ke glass daale jaate hain aur customers aate hain. Minute `g` par daala glass minute `t` par garam hai jab `t − g ≤ h`. Har customer ko sabse purana garam glass milta hai, aur thande glass phenk diye jaate hain. Har customer ke glass ka minute print karo, ya `-1`.**

```text
Input      Output
9 5        1
G 1        3
G 2        12
G 3        -1
C 4
C 8
G 10
G 12
C 17
C 17
```

Minute 4 par teeno glass garam hain, aur sabse purana, minute 1 wala, bikta hai. Minute 8 par minute 2 wala glass 6 minute purana hai: thanda, phenka gaya. Minute 3 wala glass theek 5 minute purana hai: garam, bika. Minute 17 par minute 10 wala glass thanda hai aur minute 12 wala bikta hai. Aakhri customer ko khaali tray milti hai.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me do signals hain.

Pehla signal hai **"sabse purana glass jo abhi bhi garam hai"**. "Sabse purana" ka matlab glasson ke daale jaane ka kram hai: pehle daala, pehle bika. Ye first in, first out hai: ek **queue**. Lesson ki signal table seedha yahi kehti hai: "pehla jo abhi bhi valid hai" **lazy removal wali queue** ki taraf ishaara karta hai.

Doosra signal hai **"thande glass phenk diye jaate hain"**, saath me **"minute kabhi kam nahi hote"**. Jo glass abhi thanda hai wo har baad ke minute par thanda rahega. To ek baar phenk diya, to use dobara kabhi nahi chahiye. Har glass queue se **zyada se zyada ek baar** nikalta hai, bik kar ya phenka jaa kar. Ye **amortized** ginti hai: ek customer bahut glass phinkwa sakta hai, par saare customers milkar zyada se zyada `n` phinkwaate hain.

> **Note:** Code se pehle lesson wala order check karo. Agla kise serve hota hai: sabse naye glass ko ya sabse purane ko? Bhola **sabse purana** garam glass bechta hai, to ye queue hai, stack nahi.

Statement ko uske **mukhya hisson** me todte hain:

- `G t` tray ki line ke **peeche** ek glass jodta hai.
- `C t` pehle **aage ke har thande glass** ko phenkta hai, phir agar ho to **aage wala** glass bechta hai.
- "Garam" hai **`t − g ≤ h`**: theek `h` minute purana glass abhi bhi garam hai.
- Minute **kabhi kam nahi hote**, aur ek hi minute ke events apna kram rakhte hain. To minute `t` ke customer se **pehle** minute `t` par daala glass uske liye tray par hai.
- Koi garam glass na ho to **`-1`** print karo.

Thande glass hamesha aage hi kyun hote hain? Kyunki tray ki line daalne ke kram me hai. Aage wala glass sabse purana hai. Agar koi glass thanda hai, to sabse purana bhi thanda hai, kyunki wo kam se kam utna purana hai. To thande glass hamesha aage ek block hain, aur hum unhe aage se, ek-ek karke, tab tak phenk sakte hain jab tak aage wala glass garam na ho.

Kisi logic se pehle, jo bharna hai uska dhaancha likhte hain:

```cpp
void glassReady(long long t);          // push t at the back
long long serveCustomer(long long t);  // pop cold glasses from the front,
                                       // then pop and return the front, or -1
// main: read n and h, then n events; print serveCustomer's answer for each C
```

### Input ke baare me sawaal

- Kya customer kisi glass se pehle aa sakta hai? **Haan.** Tab use `-1` milta hai.
- Kya `h` 0 ho sakta hai? **Haan.** Tab glass sirf usi minute garam hai jab daala gaya.
- Kya glass aur customer ek minute share kar sakte hain? **Haan.** List me unka kram tay karta hai.
- Minute kitne bade hain? **0 se `10^9` tak.** Antar `t − g` `int` me aata hai, par har language me surakshit rehne ke liye hum 64 bits lete hain.
- Kitne events? **60000 tak.** Kam se kam ek customer hai.

### Output ke baare me sawaal

- Kitni lines? **Har customer ki ek**, kram se.
- Line me kya hai? **Glass daalne ka minute**, customer ka minute nahi, ya `-1`.

> **Note:** Bika hua glass bhi tray se jaata hai. Jo queue sirf thande glass phenkti hai, aur bikri ke liye sirf aage wala padhti hai, wo ek hi glass do baar bechegi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
h = 5: G 1, G 2, G 3, C 4, C 8, G 10, G 12, C 17, C 17   ->  1, 3, 12, -1
```

**Kyun ye example?** Ye pehla sample hai. Minute 8 wale customer ko ek thanda glass milta hai aur phir ek glass jo **theek** `h` minute purana hai, jo abhi bhi garam hai. Minute 17 wale customer ko ek aisa thanda glass milta hai jo pehli bikri ke baad daala gaya tha. Aakhri customer ko tray khaali milti hai.

```text
h = 0: C 5, G 5, C 5, G 6, G 6, C 7   ->  -1, 5, -1
```

**Kyun ye example?** Ye doosra sample hai. Pehla customer kisi glass se pehle aata hai. Minute 5 ka glass minute 5 ke doosre customer se pehle daala gaya, to wo 0 minute purana aur garam hai. Minute 7 par **do** glass ek saath thande ho chuke hain, to code ko ek customer ke liye ek se zyada glass phenkne honge.

```text
h = 10: G 1, G 2, G 3, C 3, C 3, C 3, C 3   ->  1, 2, 3, -1
```

**Kyun ye example?** Koi glass kabhi thanda nahi hota. Har customer ko alag glass milna chahiye, sabse purana pehle, aur chauthe ko koi nahi milta. Ye check karta hai ki bika hua glass sach me tray se jaata hai.

Kuch observations:

- Tray ki line daalne ke kram me hai, to aage se peeche minute ke hisaab se sorted hai.
- Thande glass hamesha aage hote hain, kyunki sabse purane glass pehle thande hote hain.
- Thanda glass hamesha thanda rehta hai, kyunki samay sirf aage badhta hai.
- To har glass ek baar push aur zyada se zyada ek baar pop hota hai: bika, phenka, ya aakhir me tray par bacha.

### Brute force

Seedha idea: saare glass ek list me rakho. Har customer ke liye list se har thanda glass hatao, phir bacha hua sabse purana glass dhoondho aur becho.

```python
tray = [g for g in tray if t - g <= h]
if tray:
    best = min(range(len(tray)), key=lambda i: (tray[i], i))
    out.append(tray.pop(best))
else:
    out.append(-1)
```

Ye sahi hai, aur testing ke liye hamara judge hai. Par har customer poori tray dekhta hai. 30000 garam glass aur 30000 customers ke saath ye lagbhag `9 · 10^8` steps hain, aur list ke beech se `tray.pop(best)` upar se aur kharcha karta hai. 60000 events ke liye bahut dheema.

### Optimal

Tray ko daalne ke minutes ki ek **queue** rakhte hain: ek array `glasses` aur aage wale glass ka index `head`. Tray par bache glass `glasses[head], glasses[head + 1], …` hain.

- **`G t`**: `t` ko peeche jodo.
- **`C t`**: jab tak queue khaali nahi aur aage wala glass thanda hai (`t − glasses[head] > h`), use phenko: `head += 1`. Phir, agar queue khaali hai, jawab `-1` hai. Warna jawab `glasses[head]` hai, aur hum use bechte hain: `head += 1`.

```python
def serve_customer(t):
    global head
    while head < len(glasses) and t - glasses[head] > h:
        head += 1
    if head == len(glasses):
        return -1
    got = glasses[head]
    head += 1
    return got
```

Ye sahi kyun hai? Aage wala glass tray par sabse purana hai. Agar wo thanda hai, to wo kabhi bik nahi sakta, to use phenkne se kuch nahi khota. Jab aage wala glass garam hai, to uske peeche ka har glass naya hai, to wo bhi garam, aur aage wala sabse purana garam glass hai: theek wahi jo Bhola bechta hai.

Ye tez kyun hai? Har glass ek baar aata hai, `G` se. Wo zyada se zyada ek baar jaata hai, ya to `while` se (phenka gaya) ya bikri se. To poore din ke saare `while` loops milkar zyada se zyada `n` baar ghoomte hain. Har event amortized `O(1)` hai, aur din `O(n)` hai.

Ab pehla sample `h = 5` ke saath haath se chalate hain. Har event ke baad queue (`head` se aage ke glass) likhte hain:

```text
event   queue after      note
G 1     [1]
G 2     [1, 2]
G 3     [1, 2, 3]
C 4     [2, 3]           front 1 is 3 old: hot, sold -> 1
C 8     []               front 2 is 6 old: thrown; front 3 is 5 old: hot, sold -> 3
G 10    [10]
G 12    [10, 12]
C 17    []               front 10 is 7 old: thrown; front 12 is 5 old: hot, sold -> 12
C 17    []               empty -> -1
```

Paanch glass push hue, teen bike aur do phenke gaye: 5 pushes ke liye 5 pops. Jawab `1 3 12 -1` hain.

Aur doosra sample `h = 0` ke saath:

```text
event   queue after      note
C 5     []               empty -> -1
G 5     [5]
C 5     []               front 5 is 0 old: hot, sold -> 5
G 6     [6]
G 6     [6, 6]
C 7     []               front 6 is 1 old: thrown; next 6 also thrown; empty -> -1
```

Aakhri customer ek `while` loop me do glass phenkta hai. Yahi wo case hai jahan `while` ki jagah ek `if` galat ho jaata hai.

Worst case me kaam bhi gin lete hain, taaki amortized tark numbers ke saath dikhe. Maan lo Bhola subah 30000 glass daalta hai aur phir ek ghante tak koi nahi aata, to sab thande ho jaate hain. Break ke baad pehla customer `while` loop 30000 baar chalata hai: ek bahut mehenga event. Par uske baad tray khaali hai. Agle 29999 customers har ek ek ya do steps karte hain. Kul milakar loop 30000 glasson ke liye 30000 baar ghooma, har customer ke liye 30000 baar nahi. "Har glass zyada se zyada ek baar jaata hai" theek yahi vaada karta hai.

Do aur plan dimaag me aate hain. Pehla hai glasson ko minute se **sort** karna ya **heap** use karna. Par glass pehle se minute ke kram me aate hain, to queue muft me sorted hai. Heap sirf ek `log n` factor jodega.

Doosra plan hai ek **stack**: sabse naya glass becho, jo hamesha sabse garam hai. Ye kabhi thanda glass nahi bechta, to surakshit lagta hai. Par ye kahani ka niyam todta hai. Pehle sample me minute 4 wale customer ko minute 1 ki jagah minute 3 ka glass milta. Order check ise pakadta hai: kahani "sabse purana" kehti hai, to ye queue hai.

> **Note:** Aage se items ko "jab tak wo baasi hain" phenkna wahi chaal hai jo monotonic deque me hai, jo window se bahar gaye indices hatata hai. Yahan peeche se kabhi kuch nahi hatta, to saadi queue kaafi hai.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: sabse naya pehle.** Koi glasson ko stack me rakhta hai aur top bechta hai. Pehle sample me pehla jawab 1 ki jagah 3 ho jaata hai. **Seekh: "sabse purana", "pehle aao" aur "jis kram me aaye" sab ka matlab queue hai. Code se pehle order check karo.**

**Galat mod 2: `≤` ki jagah `<`.** Koi garam test ko `t − g < h` likhta hai, ya `t − g >= h` par phenkta hai. Tab theek `h` minute purana glass phenk diya jaata hai. Pehle sample me minute 8 wale customer ko 3 ki jagah `-1` milta hai. **Seekh: comparison statement se bilkul waisa hi utaaro, aur wo case test karo jahan antar `h` ke barabar ho.**

**Galat mod 3: `while` ki jagah `if`.** Koi har customer ke liye zyada se zyada ek thanda glass phenkta hai. Jab do glass ek saath thande hue, to doosra thanda glass bik jaata hai. Doosre sample me aakhri customer ko `-1` ki jagah 6 milta hai. **Seekh: "har thanda glass phenko" ek loop hai. Aage ka ek baasi item agle ke baare me kuch nahi kehta.**

**Galat mod 4: bika glass reh jaata hai.** Koi thande glass sahi phenkta hai par bikri ke liye aage wala glass sirf **padhta** hai. Tab agle customer ko wahi glass phir milta hai. Upar ke teesre example me chaaron customers ko minute 1 ka glass milta hai. **Seekh: bikri ek pop hai, peek nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya naya glass **peeche** judta hai? Haan.
- Kya thanda loop aage wala padhne se **pehle** check karta hai ki queue khaali nahi? Haan.
- Kya "thanda" theek `t − g > h` hai, `t − g ≤ h` ka ulta? Haan.
- Kya ye `while` hai, `if` nahi? Haan.
- Kya bikri `head` ko aage badhati hai? Haan.
- Kya khaali queue `-1` deti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Dekho kaise har glass ek baar push hota hai aur ek baar jaata hai, ya to phenka jaa kar ya bik kar.

[[visual:tapri-chai-dry-run]]

### Time complexity kya hai?

`G` `O(1)` hai. Ek customer ka `while` loop kai baar chal sakta hai, par har chakkar ek glass phenkta hai, aur poore din me har glass zyada se zyada ek baar phenka jaata hai. To saare events milkar `O(n)` lete hain. Time complexity `O(n)` hai. Brute force worst case me `O(n²)` hai.

### Space complexity kya hai?

Array har daala gaya glass rakhta hai: `O(n)`. Ring buffer ya aage se memory chhodne wale deque ke saath memory sirf tray ke glasson jitni hoti, par yahan `O(n)` theek hai.

### Dilchasp observations

- Queue daalne ke minute se muft me sorted hai, kyunki input samay ke kram me aata hai. Isiliye thande glass theek queue ka ek prefix hain.
- Aage se sach me delete karne ki jagah index `head` use karna har language me har step `O(1)` rakhta hai. Python me `list.pop(0)` har baar `O(n)` hota.
- Agar minute kam ho sakte, to ek thanda glass pehle ke customer ke liye phir garam ho sakta, aur use phenkna galat hota. "Minute kabhi kam nahi hote" wala niyam hi lazy removal ko surakshit banata hai.
- Ek customer ka jawab sirf usse pehle daale glasson aur usse pehle ke customers par nirbhar hai. Poora din ek left se right pass hai.
- `h = 0` ke saath glass sirf usi minute bik sakta hai jab daala gaya, aur sirf us customer ko jo list me uske baad aaye.
- Jab `h` bahut bada ho, koi glass kabhi thanda nahi hota, aur problem ek saadi queue ban jaati hai: tray khatam hone tak customers ko daalne ke kram me glass milte hain. Jab `h` bahut chhota ho, zyaadatar glass phenke jaate hain. Wahi code dono siron ko bina kisi special case ke sambhaalta hai.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 30 tak events, chhota `h`, aur aksar repeat hone wale minutes, taaki glass batches me thande hon aur kuch theek `h` minute purane hon. Kisi glass se pehle customers, ek minute me kai customers, aur `h = 0` wale cases jodo. Aakhir me ek bada rush test chalao, jisme hazaaron glass ek saath thande hon, aur uska time dekho: sahi par dheema version wahin dikhta hai.

### Aam galtiyan

- Sabse purane ki jagah sabse naya glass bechna.
- Garam test me `≤` ki jagah `<`.
- Thande glass phenkte waqt `while` ki jagah `if`.
- Bikri ke liye aage wala padhna par hataana nahi.
- Khaali queue ka aage wala padhna.
- Loop ke andar Python me `list.pop(0)`.

### Hamare tests kaun se edge cases check karte hain

Kisi glass se pehle customer; `h = 0`; theek `h` minute purana glass; ek hi minute me glass aur customer, dono kram me; ek customer ke liye bahut glass thande; glasson se zyada customers; koi glass kabhi thanda nahi; aur lambe rush ghanton me 60000 events.

### Interview follow-ups

- "Ye bhi print karo ki Bhola ne poore din me kitne glass phenke." `while` loop ke chakkar gino. Ginti zyada se zyada glasson ki ginti hai.
- "Ek customer ek saath `k` glass maang sakta hai." Thande phenko, phir aage se `k` tak pop karo. Aage wale ke peeche ka har glass naya hai, to sab garam hain. Amortized ginti ab bhi lagti hai.
- "Chai do tarah ki hai, aur customer ek tarah maangta hai." Har tarah ki ek queue rakho. Har queue ab bhi samay ke kram me hai, to wahi loop us par chalta hai.
- "Bhola har customer par jaanna chahta hai ki tray par kitne garam glass hain." `while` loop ke baad `head` se peeche tak ka har glass garam hai, to jawab bas queue ki lambai hai.
- "Customers minute ke kisi bhi kram me aate hain." Tab ek thanda glass pehle ke customer ke liye phir chahiye ho sakta hai. Pehle events ko minute se sort karo, tie par list ka kram rakhte hue, aur phir wahi code chalao.

**Seekh: jab kahani "sabse purana jo abhi bhi theek hai" serve kare, to aane ke kram me ek queue rakho aur baasi items ko aage se tab tak phenko jab tak wo baasi hain. Kyunki samay sirf aage badhta hai, har item ek baar jaata hai, aur poora din `O(n)` hai.**
