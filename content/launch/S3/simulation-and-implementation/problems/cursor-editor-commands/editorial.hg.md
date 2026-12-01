## Samasya

**Khaali text par 500000 tak keys dobara chalao: lowercase letter cursor par type hota hai; `L`, `R` cursor ko hilaate hain; `B` uske baayen ka letter mitaata hai, `D` daayen ka; `H` shuruaat par koodta hai aur `E` ant par. Jis key ke paas karne ko kuch nahi, wo kuch nahi karti. Aakhri text print karo, ya `EMPTY`.**

```
Input:
11
cahiLLLDRaE

Output:
chai
```

Dadi ne `cahi` type kiya, cursor ko `c` ke theek baad tak peeche le gayin, `a` delete kiya, `h` ke upar se aage badhin, chhoota hua `a` type kiya, aur ant par kood gayin.

## Samasya samjho

Ye classic "cursor wala editor" simulation hai. Rules chhote hain, par har key ka text ke 1 sire par ek special case hai, aur limits itni badi hain ki seedha data structure bahut slow hai. To is problem ko 2 cheezein tay karti hain: poori checklist, aur sahi state.

Apne shabdon me: Kabir ne typing seekhti dadi ki dabaayi har key record ki. Hume keys dobara chalaani hain aur wo text dikhana hai jis par wo ruki.

**Statement se checklist.** Har key ki 1 line, siron par wo kya karti hai uske saath:

1. **Letter.** Use cursor ki jagah ke theek baayen daalo, taaki cursor uske theek baad aa jaaye.
2. **`L`.** Cursor ko 1 jagah baayen le jaao. Shuruaat par: kuch nahi.
3. **`R`.** Cursor ko 1 jagah daayen le jaao. Ant par: kuch nahi.
4. **`B`.** Cursor ke theek baayen ka letter mitao; cursor unhi padosiyon ke beech rehta hai. Shuruaat par: kuch nahi.
5. **`D`.** Cursor ke theek daayen ka letter mitao. Ant par: kuch nahi.
6. **`H`.** Text ki shuruaat par koodo.
7. **`E`.** Text ke ant par koodo.
8. **Output.** Aakhri text, ya `EMPTY` agar usme koi letter nahi.

Rules 2 se 5 dobara padho: 7 me se 4 keys ka "sire par kuch nahi" case hai. Jo program inme se 1 bhoole wo crash ho sakta hai, ya chupchaap galat letter mita sakta hai. Rules 6 aur 7 maamooli lagte hain, par wahi tay karte hain ki kaunsa data structure chalega.

**State.** Hume letters order me chahiye aur cursor ki position. Sawaal ye hai ki unhe kaise rakhein ki har key sasti ho. Neeche hum 3 jawab aazmaayenge.

Limits:

- 500000 tak keys, to text me 500000 tak letters.
- C++ ke liye 1 second. To hume har key par `O(1)` kaam chahiye, ya uske kareeb. Har key `O(k)` ka matlab 500000 · 500000 = 2.5·10^11 steps tak.

> **Note:** Editor simulation me har key ke liye likho ki text ki shuruaat aur ant par kya hota hai. Wahi "kuch nahi hota" cases theek wo jagah hain jahan galat solutions crash hote hain.

Hal ka dhaancha:

```
empty text, cursor at start -> for each key: apply its rule (with the end checks) -> print text or EMPTY
```

## Hal tak pahuncho

Chalo samples haath se dobara chalaate hain. Cursor ko hum `|` likhte hain.

**Example 1:** keys `cahiLLLDRaE`.

**Kyun ye example?** Isme beech me typing, 3 baar baayen jaana, ek `D`, ek `R` aur ek `E` hai: cursor wahan se bilkul alag jagah pahunchta hai jahan letters type hue the.

```
c a h i   cahi|
L         cah|i
L         ca|hi
L         c|ahi
D         c|hi      (the a right of the cursor is erased)
R         ch|i
a         cha|i     (typed in the middle)
E         chai|
```

Jawab `chai` hai.

**Example 2:** keys `BHabBBBDLR`.

**Kyun ye example?** Ye wahan keys dabaata hai jahan unke paas karne ko kuch nahi. Pehla `B` khaali text par aata hai: kuch nahi. Khaali text par `H`: kuch nahi. Phir `ab|`. `B`, `B` dono letters mitaate hain. Teesra `B` shuruaat par hai: kuch nahi. `D`, `L`, `R` ke paas bhi karne ko kuch nahi. Text khaali hai, to hum `EMPTY` print karte hain. Jo program `B` se pehle shuruaat check nahi karta wo pehli hi key par crash hota hai.

**Example 3:** keys `dalHEchawalHDDD`.

**Kyun ye example?** Ye `H` aur `E` ke baare me hai. `dal|` ke baad `H` se `|dal` aur `E` se phir `dal|`, to `chawal` ant par type hota hai: `dalchawal|`. Phir `H` se `|dalchawal`, aur 3 `D` keys `d`, `a`, `l` mitaati hain. Jawab `chawal` hai. Ab ulte `H` aur `E` wala program trace karo. `dal|` ke baad uska `H` ant par koodta hai (cursor pehle se wahin hai) aur uska `E` shuruaat par, to `chawal` aage type hota hai: `chawal|dal`. Uska agla `H` ant par koodta hai, `chawaldal|`, aur 3 `D` keys ko daayen kuch nahi milta. Wo `chawaldal` print karta hai. 1 sample, aur ulta-pulta pakda gaya.

**Corner cases**, coding se pehle likhe hue:

- Shuruaat par `B` aur `L`; ant par `R` aur `D`; khaali text par charon 4.
- Lagaataar 2 baar `H` ya `E`.
- Har letter mita dena: `EMPTY` print karo.
- 1 test me shuruaat, beech aur ant teeno jagah typing.

### Brute force

Text ko string aur cursor ko index `cur` ki tarah rakho, 0 se length tak. Phir har rule slicing ki 1 line hai:

```
letter x: text = text[:cur] + x + text[cur:]; cur += 1
L: cur = max(0, cur - 1)
R: cur = min(len(text), cur + 1)
B: if cur > 0: text = text[:cur-1] + text[cur:]; cur -= 1
D: if cur < len(text): text = text[:cur] + text[cur+1:]
H: cur = 0
E: cur = len(text)
```

Ye saaf taur par sahi hai, aur `max`, `min` aur `if` checks theek rules 2 se 5 hain. Par har letter aur har mitaana nayi string banata hai: har key `O(length)`. 500000 keys ke liye ye lagbhag 10^11 character copies hain. Hum ise checker ki tarah rakhte hain.

Cursor par `insert` wala `vector<char>` ya `std::string` wahi idea hai, kam copying ke saath: sirf cursor ke daayen ke letters khiskte hain. Worst case me ye phir bhi har key `O(length)` hai. Hamare us test par jahan Dadi 250000 letters type karti hain, `H` dabaati hain, aur 250000 aur letters aage type karti hain, C++ `string::insert` version 1 second se zyaada leta hai, aur `insert` wali Python list lagbhag 20 seconds. Memory moves tez hain, par wo lagbhag 9·10^10 hain.

### Optimal

**Pehla idea: 2 stacks.** Text ko cursor par baanto. `left` cursor se pehle ke letters rakhta hai, order me, sabse paas wala upar. `right` cursor ke baad ke letters rakhta hai, sabse paas wala upar. Phir:

- letter: `left` par push. `B`: `left` se pop. `D`: `right` se pop.
- `L`: 1 letter `left` se `right` me. `R`: ulta.

Sab `O(1)`. Ye bada kadam hai. Par rules 6 aur 7 dekho. `H` ko **har** letter `left` se `right` me le jaana hai, aur `E` ko ulta. Ye `O(length)` hai. Jo log 250000 letters type karke phir `H`, `E`, `H`, `E`, ... 250000 baar dabaata hai, wo lagbhag 6·10^10 letters khiskaata hai, aur program theek usi test par time se bahar ho jaata hai. 2-stack idea bina `H` aur `E` ke editor ke liye perfect hai, aur jaanne layak hai, par hamare statement me wo hain.

**Hume kya chahiye.** Cursor ke paas `O(1)` me insert, cursor ke paas `O(1)` me mitaana, `O(1)` me 1 jagah chalna, aur `O(1)` me kisi bhi sire par koodna. **Doubly linked list** charon 4 karti hai, bas dono sire ek saath milne chahiye.

**List, arrays me.** Har type hue letter ko naya node number 1, 2, 3, aur aise hi aage, type ke order me do. 3 arrays rakho:

- `ch[x]`: node `x` ka letter
- `nxt[x]`: `x` ke baad wala node
- `prv[x]`: `x` se pehle wala node

**Sentinel.** 1 extra node jodo, number 0, jisme koi letter nahi. Wo pehle letter se pehle **aur** aakhri ke baad baithta hai, isliye list ek ring hai: `nxt[0]` pehla letter hai, aur `prv[0]` aakhri letter. Khaali text bas node 0 hai jo khud ki taraf point karta hai. Sentinel lagbhag har special case hata deta hai: har position se pehle aur baad hamesha ek node hai.

**Cursor.** `cur` rakho = cursor ke theek baayen wala node. Text ki shuruaat par baayen koi letter nahi, isliye `cur = 0`, sentinel.

Ab har rule 1 ya 2 lines ka hai, 2 chhote helpers ke saath:

```
linkAfter(a, x): put x between a and nxt[a]
unlink(x):       connect prv[x] and nxt[x] directly

letter: new node x; linkAfter(cur, x); cur = x
L: if cur != 0: cur = prv[cur]
R: if nxt[cur] != 0: cur = nxt[cur]
B: if cur != 0: unlink(cur); cur = prv[cur]
D: if nxt[cur] != 0: unlink(nxt[cur])
H: cur = 0
E: cur = prv[0]
```

Guards theek checklist ke "kuch nahi" cases hain: `cur != 0` matlab "shuruaat par nahi", aur `nxt[cur] != 0` matlab "ant par nahi". Aakhir me `nxt[0]` se chalo jab tak wapas 0 par na aao, letters jodte hue.

`B` `unlink(cur)` ke baad `cur = prv[cur]` kyun set karta hai? Kyunki `unlink` hataaye gaye node ka apna `prv` nahi badalta, isliye `prv[cur]` abhi bhi us letter ka naam hai jo usse pehle tha, jo ab cursor ke theek baayen hai. Ye ek chhoti trick hai; agar unsafe lage, to unlink se pehle `p = prv[cur]` save kar lo.

Chalo example 1 par arrays dekhte hain. `c`, `a`, `h`, `i` ke baad nodes 1 = `c`, 2 = `a`, 3 = `h`, 4 = `i` hain, aur ring 0 → 1 → 2 → 3 → 4 → 0 hai, to `nxt` `[1, 2, 3, 4, 0]` hai aur `prv` `[4, 0, 1, 2, 3]`, `cur = 4` ke saath. 3 `L` keys `cur` ko 3, phir 2, phir 1 karti hain. `D` node `nxt[1] = 2` ko unlink karta hai: ab `nxt[1] = 3` aur `prv[3] = 1`, aur ring 0 → 1 → 3 → 4 → 0 hai. Node 2 apne purane links ke saath arrays me pada hai, par ab koi use point nahi karta. `R` `cur = nxt[1] = 3` karta hai. Letter `a` node 5 banta hai, 3 aur 4 ke beech juda, aur `cur = 5`. `E` `cur = prv[0] = 4` karta hai. `nxt[0]` se chalne par 1, 3, 5, 4 milte hain: `c`, `h`, `a`, `i`. Dhyaan do ki koi letter memory me kabhi nahi khiska; har key par bas kuch links badle.

Ye sahi kyun hai? Har operation 1 baat sach rakhta hai: `nxt[0]` se ring par chalna text ko order me deta hai, aur cursor node `cur` ke theek baad hai. Typing naye node ko `cur` ke theek baad rakhti hai aur `cur` ko us par le jaati hai. `B` cursor ke baayen wala node hataata hai aur `cur` ko uske baayen padosi par le jaata hai. `D` cursor ke daayen wala node hataata hai aur `cur` ko chhod deta hai. `L` aur `R` 1 node chalte hain. `H` aur `E` `cur` ko 2 siron par set karte hain. Har ek apne checklist rule se milta hai, aur har ek `O(1)` hai.

**Galat mod: shuruaat par Backspace.** 2-stack version me `B` `left.pop()` hai. Check ke bina, khaali `left` par `B` Python me crash karta hai (`IndexError`), Java me exception phenkta hai, aur C++ me undefined hai (khaali `vector` par `pop_back`). Linked list me `cur != 0` bhoolna khud sentinel ko unlink kar deta hai aur ring tod deta hai. Sample 2 jaan-boojh kar `B` se shuru hota hai.

**Galat mod: `H` aur `E` ulte.** "Home" aur "End" jaldi coding me aasaani se mil jaate hain, aur program har us test par theek dikhta hai jo sirf ant par type karta hai. **Lekin ye galat jawab deta hai!** Example 3 ka trace dikhata hai: `chawal` ki jagah `chawaldal`.

> **Note:** Sentinel node "kya mere pehle koi letter hai?" ko 0 ke saath ek simple check bana deta hai, aur list ke dono sire muft me deta hai: `nxt[0]` aur `prv[0]`. Zyaadatar linked-list bugs khaali list aur siron se aate hain; sentinel unhe 2 guards tak chhota kar deta hai.

**C++ details.** `k + 1` size ke `vector<int> nxt, prv` aur ek `vector<char> ch` use karo. `linkAfter` aur `unlink` ko lambdas likho jo vectors ko reference se capture karein. 500000 keys ke liye `new` nodes wala `std::list` jahan tak ho sake mat lo: arrays tez hain aur debug karne me aasaan, aur `std::list` ka iterator bhi chalta hai par `end()` ke saath dhyaan chahiye.

**Java details.** `static` fields ki tarah `int[] nxt, prv` aur ek `char[] ch`, `static` helper methods ke saath. Key string 1 `readLine()` se padho, aur output `StringBuilder` me banao.

**Python details.** `k + 1` size ki 3 lists. Loop ki body 1 character par `if` tests ki ek chain hai; ye limit ke andar aaraam se 500000 baar chalti hai.

## Code likho

Code ko checklist se milao:

- Rules 2 aur 4: kya `L` aur `B` `cur != 0` se guarded hain?
- Rules 3 aur 5: kya `R` aur `D` `nxt[cur] != 0` se guarded hain?
- Rules 6 aur 7: kya `H` `cur = 0` hai aur `E` `cur = prv[0]`, ulta nahi?
- Rule 1: kya har type hue letter ke liye naya node use hota hai, kabhi dobara nahi? (Node numbers `k` tak jaate hain, isliye `k + 1` size ke arrays kaafi hain.)
- Rule 8: kya `nxt[0] == 0` hone par `EMPTY` print hota hai?

Dhyaan do ki mitaaye gaye nodes bas arrays me peeche chhoot jaate hain. Hum unhe kabhi dobara use nahi karte, aur zaroorat bhi nahi: kul zyaada se zyaada `k` letters hain.

[[code-tabs]]

C++ aur Java code `nxt`, `prv` aur `ch` ko arrays me rakhte hain, `linkAfter` aur `unlink` helpers ke saath, aur har key ko 1 `if` chain me sambhaalte hain. Python code wahi hai, helpers nested functions ki tarah. Teeno 3 `size` sirf neeche ke dry run ke liye rakhte hain; jawab ko iski zaroorat nahi.

## Jaancho aur seekho

Chalo sample 1 dekhte hain.

[[visual:cursor-dry-run]]

`c`, `a`, `h`, `i` har ek ek node jodta hai, aur cursor `i` ke baad jaata hai: 4 letters. 3 `L` keys cursor ko `i`, `h` aur `a` ke peeche le jaati hain, to wo `c` ke theek baad hai. `D` daayen ka `a` unlink karta hai: 3 letters, cursor abhi bhi `c` ke baad. `R` `h` ke upar se jaata hai. `a` `h` ke baad judta hai, cursor uske baad: phir se 4 letters. `E` `prv[0]` par koodta hai, jo `i` hai. `nxt[0]` se chalne par `chai` padhte hain.

Pehle saare 3 samples chalao. Phir corner cases:

- Khaali text par `LRBDHE`: har key guarded hai. `EMPTY`.
- `abcLLLLLx`: 4th aur 5th `L` kuch nahi karte, to `x` aage jaata hai: `xabc`.
- `mangoHDDDD`: shuruaat se 4 deletes `o` chhodte hain.

Phir slicing wale brute force ke saamne stress test:

```
for i in $(seq 1 500); do
  echo "$i 12 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Small mode sirf letters `a`, `b`, `c` use karta hai, aur aadhi keys commands hain, isliye text chhota rehta hai aur cursor baar-baar dono siron se takraata hai. Hamara code saare 500 seeds par match hua.

> **Note:** Speed tests ke liye socho ki har slow idea ko kya pasand nahi. Aage typing array insert ko dukh deti hai; `H`, `E`, `H`, `E` 2 stacks ko. Hamare bade tests me dono hain.

**Time complexity:** `O(k)`: har key `O(1)`, phir letters par 1 walk.

**Space complexity:** 3 arrays ke liye `O(k)`.

Dilchasp baatein:

- **Data structure simulation ka hissa hai.** Rules aasaan the; aisi state chunna jo har rule ko `O(1)` banaaye, asli kaam tha.
- **2 stacks tab tak badhiya hain jab tak koodna na pade.** Cursor ke paas left, right, insert aur mitaane ke liye 2 stacks sabse simple jawab hain. `H` aur `E` unhe tod dete hain.
- **Sentinel dono sire deta hai.** Node 0 wali ring me `nxt[0]` pehli cheez hai aur `prv[0]` aakhri.
- **Har "kuch nahi hota" rule ek guard hai.** 4 keys, 4 guards.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Jo logs `H` aur `B` baar-baar dabaate hain wo shuruaat par Backspace chhoote hain.
- Jo logs type karte hain, phir `H`, phir aage type karte hain, wo array insert ko rokte hain.
- `H` aur `E` baari-baari wale logs 2 stacks ko rokte hain.
- Sample 3 ulte `H` aur `E` pakadta hai.

Aam galtiyan:

- Siron par `B`, `L`, `R` ya `D` par guard nahi.
- `H` aur `E` ulte.
- Array ya string ke beech me insert.
- `EMPTY` bhoolna.

Is chapter ki related problems: `passbook-commands` (ek aur commands ki list jo state par 1-1 karke lagti hai) aur `parking-gate-log` (events ke log ko order me dobara chalaana).

Interview follow-ups:

- **Agar "aakhri key undo karo" bhi chahiye?** Har key ne kya badla uska ek stack rakho (juda ya hata node, purana `cur`), aur use ulta karo. Linked lists isse aasaan banati hain, kyunki unlink hua node apne padosi yaad rakhta hai.
- **Agar editor me kai lines hon aur "up" key ho?** Tab har line apni list hai, aur cursor ko column bhi chahiye; upar jaane ke liye upar wali line me wahi column dhoondhna padta hai, jisme `O(1)` se zyaada lagta hai jab tak aur kuch store na karo.
- **Agar har key ke baad text print karna ho?** Akela output hi `O(k^2)` letters ho sakta hai, isliye limits bahut chhoti honi padengi.
- **Agar `H` ya `E` na ho?** Tab 2 stacks sabse simple sahi jawab hain, aur linked list ki zaroorat nahi.

**Revision card:** arrays me doubly linked list, sentinel node 0 ring band karta hai, `cur` = cursor ke baayen ka node. Type: `cur` ke baad link. `B`: `cur` unlink. `D`: `nxt[cur]` unlink. `H`: `cur = 0`. `E`: `cur = prv[0]`. Dono siron par guards.

**State aise chuno ki simulation ka har rule sasta ho, aur har "sire par kuch nahi hota" ko guard bana do.**
