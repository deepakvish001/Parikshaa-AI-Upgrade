## Samasya

**Har string `R`, `G`, `B` bulbs ki ek line hai. Sabse kam bulbs nikaalo taaki koi do padosi ek rang ke na hon, aur print karo ki kitne nikaale aur kaunsi string bachi.**

```text
Input          Output
2              1 RGB
RRGB           2 G
GGG
```

`RRGB` me do laal bulbs saath-saath hain, isliye unme se ek jaata hai: 1 removal, `RGB` bachti hai. `GGG` me teeno hare hain, isliye do jaane chahiye aur `G` bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Ye pehla kadam hai.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. "Ek rang ke padosi" hi ishaara hai: ye **runs** ki baat karta hai, yaani saath-saath barabar letters ke block, jo humne strings chapters me run-length encoding ke saath dekhe the.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **alag** strings milti hain. Har ek ko **apni line** milti hai.
- Sundar matlab: **koi do padosi barabar nahi**.
- Ek bulb nikaalne se uske dono taraf wale **padosi** ban jaate hain. Baaki apna **kram** rakhte hain.
- Hum **do cheezein** print karte hain: kitne nikaale, aur kaunsi string bachi.
- Sabse kam removals poochhe gaye hain, isliye zaroorat se zyada nahi nikaalne.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read t
    // for each test: read the string s
    //     walk s and decide for every bulb: keep or remove
    //     print the count of removed bulbs, a space, the kept bulbs
    return 0;
}
```

### Input ke baare me sawaal

- Kitni strings? **`10^4` tak.**
- Kitni lambi? **1 se `10^5` bulbs**, aur saari strings milakar zyada se zyada `5·10^5`.
- Kaunse letters? **Sirf `R`, `G`, `B`**, bina spaces ke likhe.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab string pehle se sundar ho.
- Kya bachi string khaali ho sakti hai? **Nahi**. Ek bulb hamesha sundar hai, isliye kam se kam ek bachta hai.

> **Note:** "Kya bachi string khaali ho sakti hai?" poochhna faayde ka hai, tab bhi jab tumhe lagta hai jawab nahi hai. Yahan jawab batata hai ki print karne ke liye koi khaas khaali case nahi hai.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
RRGB  ->  1 RGB
```

**Kyun ye example?** Shuru me barabar padosiyon ki ek jodi. Ye sabse chhota asli case hai.

```text
GGG  ->  2 G
```

**Kyun ye example?** Teen ka ek akela run. Ye dikhata hai ki lambaai 3 ke run ki keemat **2** removals hai, na 1 na 3.

```text
RGBBB  ->  2 RGB
```

**Kyun ye example?** Run string ke **aakhir** me hai. "Agle bulb" ko dekhne wale loops aksar aakhri bulb bhool jaate hain.

Kuch observations:

- String ko **runs** me kaato: `RRGB` hai `RR`, `G`, `B`. Run ke andar har padosi jodi barabar hai; do runs ke beech rang alag hain.
- Lambaai `L` ke run ko **theek ek** bulb rakhna hai. Agar uske do bulb bachein, to wo ek rang ke padosi ban jaayenge. Isliye uski keemat `L - 1` removals hai.
- Run ke andar bulbs nikaalne se kabhi do alag runs ek hi rang ke saath nahi milte, kyunki paas-paas ke runs ke rang pehle se alag hain.
- To jawab hai **saare runs par `L - 1` ka jod**, aur bachi string me **har run ka ek bulb** hai.

### Brute force

Sabse seedha plan kahani ki nakal karta hai: jab tak koi padosi jodi barabar hai, pehli aisi jodi ka doosra bulb nikaalo aur gino.

```python
changed = True
while changed:
    changed = False
    for i in range(len(s) - 1):
        if s[i] == s[i + 1]:
            s = s[:i + 1] + s[i + 2:]
            removed += 1
            changed = True
            break
```

Ye sahi hai, par har removal ek nayi string banata hai aur khoj phir se shuru karta hai. `10^5` barabar bulbs ke liye ye lagbhag `10^10` kadam hain.

### Optimal

Observations se ek hi walk milta hai. Ek bulb **apne run ka pehla** hai jab wo bulb 0 ho ya uska rang pichhle bulb se alag ho. Unhe rakho; baaki har bulb nikaal do.

```python
def make_pretty(s):
    removed = 0
    kept = []
    for i in range(len(s)):
        if i > 0 and s[i] == s[i - 1]:
            removed += 1
        else:
            kept.append(s[i])
    return removed, "".join(kept)
```

Chalo `RRGB` par ise haath se chalate hain, index 0 se:

- `i = 0`, `R`: pehla bulb ek run shuru karta hai. Rakho. Kept `R`.
- `i = 1`, `R`: `s[0]` jaisa. Nikaalo. Removed 1.
- `i = 2`, `G`: `s[1] = R` se alag. Rakho. Kept `RG`.
- `i = 3`, `B`: `s[2] = G` se alag. Rakho. Kept `RGB`.

Hum `1 RGB` print karte hain. Dhyaan do ki hum **pichhle** bulb `s[i - 1]` se compare karte hain, isliye aakhri bulb bhi baaki sab jaisa sambhalta hai.

Ek galat raasta dekhne laayak hai: **runs** ginna swabhaavik lagta hai, kyunki runs hi humne dhoondhe. Par `RRGB` me 3 runs hain aur sirf 1 removal chahiye. **Seekh: theek-theek bolo ki kya gina ja raha hai. Yahan wo extra bulbs hain, har run ke `L - 1`, runs nahi.**

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya bulb 0 hamesha bachta hai? Haan, `i > 0` wala check use rakhta hai.
- Kya aakhri bulb dekha jaata hai? Haan, loop `len(s) - 1` tak jaata hai aur peeche compare karta hai.
- Kya `removed` aur kept string **har** test ke liye nayi shuru hoti hain? Haan, dono har test wali call ke andar bante hain.
- Kya `removed + len(kept)` barabar `len(s)` hai? Hona chahiye, aur hai, ye ek muft check hai.
- Java me kept string ek `StringBuilder` hai, isliye bulb jodna sasta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko bulb-dar-bulb dekhte hain.

[[visual:festival-light-strings-dry-run]]

### Time complexity kya hai?

Har bulb ek baar dekha jaata hai aur ek padosi se compare hota hai, isliye ek string `O(n)` leti hai. Time complexity `O(total length)` hai, zyada se zyada `5·10^5` kadam.

### Space complexity kya hai?

Ek test ki kept string ke liye `O(n)`.

### Dilchasp observations

- Sundar string run-length encoding hai **bina counts ke**, aur removals ki ginti `count - 1` ka jod hai.
- Jawab is baat par nirbhar nahi ki run ka **kaunsa** bulb rakhein. Har choice se wahi string bachti hai.

### Aam galtiyan

- Extra bulbs ki jagah runs ki ginti print karna.
- `s[i + 1]` se compare karna aur aakhri bulb se pehle ruk jaana, to wo kabhi nahi rakha jaata.
- Count ko test loop ke bahar rakhna aur kabhi wapas 0 na karna.
- Java me loop me `+` se kept string banana, jo lambi strings ke liye dheema hai.

> **Note:** "Tests ke beech reset karna bhool gaya" kai-test wale problems ki mistake diary ki sabse aam line hai. Har per-test value per-test code ke andar banao, to ye bug ho hi nahi sakta.

### Hamare tests kin edge cases ko jaanchte hain

Ek akela bulb, pehle se sundar strings, ek rang ki strings, bilkul aakhir me ek run, `10^5` bulbs tak ke lambe runs, kai chhote tests, aur apni limit par total lambaai.

### Interview follow-ups

- "Sabse kam bulbs nikaalo taaki koi **teen** lagaataar barabar na hon." Har run `min(L, 2)` bulbs rakhta hai.
- "Nikaalne ki jagah **rang badal kar** sundar banao." Tab `L` ke run ko `L / 2` badlaav chahiye (poore number wala bhaag).

**Reflection naye idea ko purane se jodta hai: ye strings chapter ka run-length encoding hai, har run ka ek letter rakhte hue aur baaki ginte hue.**
