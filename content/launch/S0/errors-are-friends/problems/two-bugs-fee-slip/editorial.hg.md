## Samasya

**Coaching ki fee slip me `Student: <name>` aur phir `Fee: Rs. <f>` dikhna chahiye. Starter ka program chalta hai, par isme 2 galtiyan hain: har line me ek. Dono dhoondho aur theek karo.**

```text
Input:  Tanvi 4500
Output: Student: Tanvi
        Fee: Rs. 4500
```

Is chapter ka ye pehla sawaal hai jisme ek se zyada bug hain. Tareeka nahi badalta. Hum bas loop do baar ghoomte hain.

## Samasya samjho

Ye "bug theek karo" wala sawaal hai. Starter ek poora program hai jo compile hota hai, chalta hai, aur Wrong Answer paata hai. Statement batata hai ki 2 galtiyan hain. Asli zindagi me koi nahi batata kitni hain, isliye tab tak check karte raho jab tak har line match na ho.

> **Note:** Jab program me 2 bug hon, to ek theek karne par bhi Wrong Answer milta hai. Iska matlab ye nahi ki aapka fix galat tha. Matlab ye hai ki kaam abhi baaki hai.

**Input.** Ek line: 1 se 20 English letters ka naam, ek space, aur fee `f` jo 1 se 100000 tak hai. Starter ne dono ko `name` aur `f` me pehle hi padh liya hai. Wo hissa sahi hai.

**Output.** Bilkul 2 line:

1. `Student: ` aur phir naam, bilkul waisa jaisa type hua.
2. `Fee: Rs. ` aur phir fee. Dot ke baad ek space hai.

**Starter.** Ye C++ version hai. Baaki languages me bhi yahi lines hain.

```cpp
cout << "Studnet: " << name << "\n";
cout << "Fee: Rs." << f << "\n";
```

Pehla kadam: starter ko sample `Tanvi 4500` par chalao aur milao.

| Line | Expected | Starter chhaapta hai |
|---|---|---|
| 1 | `Student: Tanvi` | `Studnet: Tanvi` |
| 2 | `Fee: Rs. 4500` | `Fee: Rs.4500` |

Jaldi se dekho to dono lines theek lagti hain. Yahi jaal hai. Inhe character by character padho:

- Line 1: `S`, `t`, `u`, `d`, phir `n` jahan hum `e` chahte hain. Letters `e` aur `n` ulat gaye hain. **Bug 1: label ki spelling galat hai.**
- Line 2: `Rs.` ke baad hum space chahte hain, aur starter seedha `4` par chala jaata hai. **Bug 2: ek space missing hai.**

Judge line ke aakhir ke spaces ignore karta hai, par ye space beech me hai. Beech me missing space asli farak hai, aur judge Wrong Answer kehta hai.

## Hal tak pahuncho

Chalo kuch inputs ke liye sahi slip nikaalte hain.

**Udaharan 1:** `Tanvi 4500` → `Student: Tanvi` aur `Fee: Rs. 4500`.

Kyun ye example? Ye sample hai, aur upar wali comparison table isi se bani. Ye dono bugs ek saath dikhata hai.

**Udaharan 2:** `A 1` → `Student: A` aur `Fee: Rs. 1`.

Kyun ye example? Ye sabse chhota input hai. Ye dikhata hai ki bugs values par nirbhar nahi. Jab tak dono theek na hon, har test fail hota hai.

**Udaharan 3:** `STUDNET 777` → `Student: STUDNET` aur `Fee: Rs. 777`.

Kyun ye example? Naam galat label jaisa dikhta hai. Hum label code me theek karte hain, input ka naam kabhi nahi. Naam bilkul waisa chhapta hai jaisa type hua.

**Udaharan 4:** `Vishwanathanarayanan 100000` → `Student: Vishwanathanarayanan` aur `Fee: Rs. 100000`.

Kyun ye example? Isme sabse lamba naam aur sabse badi fee hai. C me naam `char name[32]` me aata hai, aur 100000 ek `int` me.

**Observations.**

- Dono bugs fixed text me hain, variables me nahi. Input padhna sahi hai.
- Har bug alag line me hai. Isliye comparison table 2 galat rows dikhati hai.
- Galat spelling wala shabd aasaani se chhoot jaata hai, kyunki dimaag wahi padhta hai jo wo expect karta hai. Dheere chalo aur label letter by letter bolo.

2 bugs ke saath tareeka:

1. Sample par chalao.
2. Line by line milao, phir character by character.
3. Pehla farak aur uski code line dhoondho.
4. Wo ek cheez theek karo.
5. Dobara chalao. Agar abhi bhi kuch alag hai, to kadam 2 par wapas jao.

### Brute force

Brute force tareeka hai 2 print lines delete karke statement se dobara type karna, ya poora program shuru se likhna.

```text
READ name, f
PRINT "Student: " + name
PRINT "Fee: Rs. " + f
```

Ye chal sakta hai. Par dobara type karte waqt naya typo ho sakta hai, shaayad wahi wala. Usse bhi bura, aap kabhi nahi seekhte ki galat kya tha, to agli baar wahi galti phir karoge.

### Optimal

Optimal tareeka hai 2 targeted fixes, ek-ek karke:

```text
fix 1: "Studnet: "  →  "Student: "
run the sample: line 1 now matches, line 2 still differs
fix 2: "Fee: Rs."   →  "Fee: Rs. "
run the sample: both lines match
```

Ek baar me ek cheez theek karna zaroori hai. Agar aap 5 cheezein badlo aur output phir bhi galat ho, to pata nahi chalta kis badlav ne madad ki aur kisne nuksaan kiya. Har run me ek badlav ho, to har run kuch batata hai.

**Ek galat raasta.** Learner label theek karta hai, sample chalata hai, dekhta hai ki line 1 ab match karti hai, aur submit kar deta hai. Judge Wrong Answer kehta hai, kyunki line 2 abhi bhi `Fee: Rs.4500` chhaapti hai. **Seekh: fix ke baad har line phir se milao, sirf wo nahi jo badli.**

**Ek aur galat raasta.** Doosra learner pehle space wali problem dekhta hai, use theek karta hai, aur submit kar deta hai. Line 1 abhi bhi `Studnet:` kehti hai. Wahi verdict. Akela koi bhi half-fix har test fail karta hai, isiliye humare tests me dono half-fixes galat solutions ki tarah shaamil hain.

## Code likho

Theek kiya program starter hi hai, bas 2 chhote badlav. Submit se pehle ye check karo:

- Kya label ki spelling `Student` hai, capital `S` aur colon ke saath?
- Kya `Rs.` ke baad bilkul ek space hai, aur `Fee:` ke baad bhi ek?
- Kya doosre fix ke baad dono samples chalaye?
- Kya naam bina badle chhapa, uske case ke saath jaisa type hua?

[[code-tabs]]

> **Note:** Labels yaad se type karne ki jagah statement se copy karo. Copy karne se spelling galat nahi ho sakti.

## Jaancho aur seekho

Chalo theek kiye code ka sample `Tanvi 4500` par dry run karte hain.

[[visual:fee-slip-dry-run]]

| Kadam | name | f | ab tak chhapa |
|---|---|---|---|
| read | `Tanvi` | 4500 | – |
| label | `Tanvi` | 4500 | `Student: Tanvi` |
| fee | `Tanvi` | 4500 | `Student: Tanvi`, `Fee: Rs. 4500` |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Hum naam aur kuch fixed characters chhaapte hain.

**Space complexity kya hai?** Naam ke liye O(L), aur kuch extra nahi.

**Dilchasp observations.**

- Output ek nazar me "sahi dikhta" tha. Sirf character by character check ne bugs pakde.
- Fix 1 ke baad verdict nahi badla, par comparison table badli. Verdict na badle tab bhi table progress dikhati hai.
- Judge line ke aakhir me missing space ignore karta hai, beech wala kabhi nahi.

**Aam galtiyan.**

- Ek bug theek karke bina dobara milaaye submit karna.
- Label ki jagah student ka naam "theek" karna.
- `Rs.` ke baad ek ki jagah 2 space daalna.
- Space theek karte waqt `Rs.` ko `Rs` ya `Rs:` kar dena.

**Related sawaal.** `tiffin-share-zero-divide` try karo (ek bug jo crash karta hai), phir `three-bugs-rail-ticket` (3 bugs, unme se ek debug line).

**Interview follow-up.** "Aapne bug theek kiya aur test abhi bhi fail hai. Kya karoge?" Ghabra kar fix wapas mat lo. Output phir se milao. Aksar pehla fix sahi tha aur ek doosra bug hai.

> **Note:** Apni galti-diary me dono likho: "label ki galat spelling" aur "beech me missing space". Ye bhi likho ki aapne unhe ek-ek karke dhoondha.

**Ek fix, ek run, har line phir se milao: jab tak kuch alag na bache, dohraate raho.**
