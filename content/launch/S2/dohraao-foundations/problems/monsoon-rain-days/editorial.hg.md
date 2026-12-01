## Samasya

**Har season ke liye hume har din ki baarish milti hai. Sabse lambi lagaataar baarish wale dinon (0 se zyada) ki ladi ki lambai aur wo 1-based din print karna hai jis par wo shuru hoti hai, tie par pehli ladi, aur kabhi baarish na ho to `0 0`.**

```text
Input                Output
2                    3 5
8                    2 1
0 12 5 0 3 7 9 0
5
4 4 0 6 6
```

Season 1 me baarish ki ladiyan din 2 se 3 aur din 5 se 7 hain. Doosri lambi hai: lambai 3, din 5 se shuru. Season 2 me do ladiyon ki lambai 2 hai, aur pehli din 1 par shuru hoti hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ka pehla kadam samajhna hai, to chalo use dheere karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **seasons** milte hain, har ek `n` baarish values ki list.
- Din **baarish wala** hai jab uski value **0 se zyada** ho. Uske baad matra se fark nahi padta: 1 mm aur 500 mm dono baarish wale hain.
- **Ladi** matlab **lagaataar** baarish wale din. Ek sookha din use tod deta hai.
- Hum **do numbers** print karte hain: sabse lambi ladi ki lambai aur uska **shuru ka din**, jo **1 se** gina jaata hai.
- Tie par **pehli** ladi jeetti hai. Bilkul baarish na ho to `0 0` print hota hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each season: read n and the n values
    //     walk the days once, keeping the current streak and the best streak
    //     print best length and best start
    return 0;
}
```

### Input ke baare me sawaal

- Kya season khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Kya har din sookha ho sakta hai? **Haan**. Tab jawab `0 0` hai.
- Kya har din baarish ho sakti hai? **Haan**. Tab jawab `n 1` hai.
- Kul kitne din? Saare seasons milakar **zyada se zyada 2·10^5**.

### Output ke baare me sawaal

- Shuru ka din **1-based** hai. Hamare arrays 0-based hain, to din ka number = index + 1.
- Har season ki ek line, do numbers ek space ke saath.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0 12 5 0 3 7 9 0   ->  3 5
```

**Kyun ye example?** Isme alag lambai ki do ladiyan hain, aur lambi wali doosri aati hai. Jawab ka shuru, pehli baarish ka shuru nahi hai.

```text
5 0 8 8 8 1   ->  4 3
```

**Kyun ye example?** Sabse lambi ladi **aakhri din** tak chalti hai. Uske baad koi sookha din use "band" karne nahi aata.

```text
4 4 0 6 6   ->  2 1
```

**Kyun ye example?** Do ladiyon me tie hai. Pehli ko jeetna chahiye.

Kuch observations:

- Ye arrays chapter ka "max with index" pattern hai, par jis value ko hum bada karte hain wo ek **chalti ginti** hai, array ka element nahi.
- Hume variables ke **do jode** chahiye: abhi wali ladi (`cur_len`, `cur_start`) aur ab tak ki sabse achhi (`best_len`, `best_start`).
- Nayi ladi theek tab shuru hoti hai jab `cur_len` 0 ho aur baarish wala din mile.
- Ek walk kaafi hai, isliye kaam `O(n)` hai.

### Brute force

Har din ko shuru maan kar dekho. Har shuru se aage chalo jab tak baarish ho, aur sabse lambi rakho:

```python
for s in range(n):
    length = 0
    while s + length < n and rain[s + length] > 0:
        length += 1
    if length > best_len:
        best_len, best_start = length, s + 1
```

Ye sahi hai, aur strict `>` tie par pehla shuru rakhta hai. Par jis season me har din baarish ho, wahan har shuru aakhir tak chalta hai: lagbhag `n^2 / 2` kadam, jo 10^5 dinon ke liye bahut dheema hai.

### Optimal

Dinon par ek baar chalo. Baarish wale din par: agar `cur_len == 0`, to `cur_start = i + 1`; phir `cur_len += 1`; phir **turant**, agar `cur_len > best_len`, to abhi ki ladi ko best me copy karo. Sookhe din par: `cur_len = 0`.

Chalo `0 12 5 0 3 7 9 0` par haath se chalate hain, index 0 se shuru karke:

- Index 0: sookha, `cur_len = 0`.
- Index 1: baarish, nayi ladi, `cur_start = 2`, `cur_len = 1`. 0 se behtar, to best `1, 2` hai.
- Index 2: baarish, `cur_len = 2`. Best `2, 2` hai.
- Index 3: sookha, `cur_len = 0`.
- Index 4: baarish, nayi ladi, `cur_start = 5`, `cur_len = 1`. 2 se behtar nahi.
- Index 5: `cur_len = 2`. Barabar, behtar nahi.
- Index 6: `cur_len = 3`. Behtar: best `3, 5` hai.
- Index 7: sookha. `3 5` print karo.

Ek galat mod jo dekhne layak hai: bahut log best se tulna sirf tab karte hain jab sookha din aaye, kyunki "ladi wahi khatam hoti hai". `5 0 8 8 8 1` par aakhri ladi ko kabhi sookha din nahi milta, isliye code `1 1` print karta hai. **Seekh: jawab ko usi pal jaancho jab wo badal sakta hai, ya loop ke baad wala extra check yaad rakho.**

Doosra galat mod: sookhe din par `cur_len` reset karna, par `cur_start` sirf sabse pehli baarish par set karna. Lambai sahi hai, par pehle example me shuru din 2 par hi atka rehta hai. **Seekh: jab ladi dobara shuru ho, to us ladi ka har variable dobara shuru hota hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya best baarish wali branch ke andar update hota hai, taaki aakhri ladi bhi jaanchi jaaye? Haan.
- Kya tulna strict `>` hai, taaki tie par pehli ladi jeete? Haan.
- Kya shuru ka din `i + 1` hai, `i` nahi? Haan.
- Kya bina baarish wala season `0 0` print karta hai? Haan, best kabhi nahi badalta.
- Kya `cur_*` aur `best_*` har season ke liye naye bante hain? Haan, wo function ke andar rehte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har baar jab sabse lambi ladi badhti hai, aur har print hui line.

[[visual:monsoon-rain-days-dry-run]]

### Time complexity kya hai?

Dinon par ek walk, har din `O(1)` kaam, isliye Time complexity har season ki `O(n)` hai aur kul `O(2·10^5)`.

### Space complexity kya hai?

Ek season ki values ke liye `O(n)`; logic khud chaar variables use karta hai.

### Dilchasp observations

- Loop ke andar best update karne se "loop ke baad" wala special case poori tarah hat jaata hai.
- Ladi do numbers se bataayi jaati hai, isliye use do variables chahiye, aur dono ko saath me dobara shuru hona chahiye.
- Baarish ki matra kabhi use nahi hoti, sirf ye ki wo 0 se zyada hai ya nahi.

### Aam galtiyan

- Aakhri din tak chalne wali ladi bhool jaana.
- Nayi ladi shuru hone par lambai badalna par shuru ka din nahi.
- `>=` likhna, jo tie par aakhri ladi deta hai.
- 0-based index ko din ki tarah print karna.

### Hamare tests kin edge cases ko jaanchte hain

Bina baarish ka season, aisa season jahan har din baarish ho, ek din ka season, bilkul aakhir me sabse lambi ladi, door-door do barabar sabse lambi ladiyan, bahut bhaari baarish ki values aur kai chhote seasons.

### Interview follow-ups

- "Sabse lambi sookhi ladi bhi print karo." Wahi walk ulti shart ke saath, ya variables ka ek doosra joda.
- "Ladi ke andar ek sookha din chalne do." Ab ladi ko yaad rakhna hoga ki uska aakhri sookha din kahan tha: aage ke stage ka ek chhota two-pointer idea.

**Reflection naye idea ko purane se jodta hai: ye max with index hai, jahan value ek chalti ginti hai jo sookhe din par dobara shuru hoti hai.**
