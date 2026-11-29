## Samasya

**Hume paani ke level ki `n` readings milti hain. Har negative reading ko usi array me hatana hai, baaki ko unke purane kram me rakhna hai, aur print karna hai ki kitni bachi aur kaunsi.**

```text
Input                    Output
7                        4
12 -3 0 25 -1 -40 8      12 0 25 8
```

Readings -3, -1 aur -40 kachra hain. 0 asli reading hai (khaali tanki), isliye wo rehti hai. Chaar readings bachti hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Kuch hatao, kram rakho, usi array me" array modification wala write-index idea hai.

Chalo statement ko uske **key parts** me todte hain:

- Hume ek row me `n` **readings** milti hain.
- Reading **kachra** sirf tab hai jab wo **negative** ho, yaani `< 0`.
- **0 wali reading rehti hai**. Ye zaroori hai.
- Bachi hui readings apne **purane kram** me rehti hain.
- Hum **do lines** print karte hain: ginti, phir bachi hui readings.
- Agar kuch nahi bachta, to doosri line **khaali** hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int cleanList(vector<int>& a, int n) {
    // move every kept reading to the front of a
    // return how many were kept
}

int main() {
    // read n and a
    // w = cleanList(a, n)
    // print w, then a[0] .. a[w - 1]
    return 0;
}
```

Function ko vector **reference se** milta hai, isliye jo badlav wo karta hai wo `main` ko bhi dikhte hain.

### Readings ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**.
- Kya har reading negative ho sakti hai? **Haan**. Tab ginti 0 hai.
- Kya koi bhi reading negative na ho, aisa ho sakta hai? **Haan**. Tab list waisi hi rehti hai.
- Range? **-1000 se 1000.** `int` kaafi hai.

### Output ke baare me sawaal

- Pehli line: 0 se `n` tak ka ek number.
- Doosri line: bachi hui readings, single spaces, shayad khaali.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 -3 0 25 -1 -40 8   ->  4 / 12 0 25 8
```

**Kyun ye example?** Isme kachra ek run ki shuruaat me, beech me aur ek run ke aakhir me hai, aur ek asli 0 hai jo rehna chahiye.

```text
-6 -1 -30 -2          ->  0 / (empty line)
```

**Kyun ye example?** Kuch nahi bachta. Ginti 0 hai aur doosri line khaali hai, par wo phir bhi print hoti hai.

```text
0 0 -7 0 3            ->  4 / 0 0 0 3
```

**Kyun ye example?** Zyadatar bachi hui readings zero hain. Jo code 0 ko kachra maanta hai wo `1 / 3` print karta hai, to ye example use turant pakad leta hai.

Kuch observations:

- Reading tab rehti hai jab `a[i] >= 0` ho, aur tab chhodi jaati hai jab `a[i] < 0` ho.
- Bachi hui readings aage se boxes `0, 1, 2, ...` ek ke baad ek bharti hain.
- Ab tak bachi readings ki ginti hi aage ka **agla khaali box** bhi hai.

### Brute force

Ek doosri list banao aur har wo reading jo negative nahi hai usme copy karo:

```python
kept = [x for x in a if x >= 0]
print(len(kept))
print(" ".join(map(str, kept)))
```

Ye sahi hai aur tez bhi. Par ye `n` boxes tak ki doosri list use karta hai, aur club ne safai usi array me maangi thi.

### Optimal

Ek **write index** `w` rakho, aage ka agla khaali box, jo 0 se shuru hota hai. `i` ko 0 se `n - 1` tak chalao. Agar `a[i]` negative hai, to use chhod do. Warna use box `w` me copy karo aur `w` ko ek kadam right le jao. Aakhir me boxes `0 .. w - 1` me bachi hui readings hain, aur `w` unki ginti hai.

```python
w = 0
for i in range(n):
    if a[i] < 0:
        continue
    a[w] = a[i]
    w += 1
```

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: 12 rehta hai. `a[0] = 12`, `w = 1`.
- `i = 1`: -3 negative hai. Chhodo; `w` 1 hi rehta hai.
- `i = 2`: 0 rehta hai. `a[1] = 0`, `w = 2`.
- `i = 3`: 25 rehta hai. `a[2] = 25`, `w = 3`.
- `i = 4` aur `i = 5`: -1 aur -40 chhode jaate hain.
- `i = 6`: 8 rehta hai. `a[3] = 8`, `w = 4`.

Array ab `12 0 25 8 -1 -40 8` hai. Pehle `w = 4` boxes jawab hain, aur aakhri teen boxes purane bache-khuche hain.

Kya copy kisi aisi reading ko mita sakti hai jo humne abhi padhi nahi? Nahi. `w` sirf tab hilta hai jab `i` hilta hai, isliye hamesha `w <= i`. Hum sirf us box me likhte hain jise hum paar kar chuke hain.

Ek galat mod jo dekhne layak hai: hum `if a[i] <= 0: continue` likh dete hain, kyunki "kharab reading" sunne me "zero ya kam" jaisa lagta hai. Pehle sample par ye `3` aur `12 25 8` print karta hai: khaali tanki gayab ho gayi. Doosri fisalan hai aakhir me poora array print kar dena, bache-khuche ke saath, ya ginti me `n` print kar dena. **Seekh: kya hatana hai uska niyam shabd-dar-shabd padho, aur compaction ke baad sirf `w` boxes jawab ke hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya skip ka test `a[i] < 0` hai, strict? Haan, isliye 0 rehta hai.
- Kya `w` 0 se shuru hota hai aur sirf bachi readings par badhta hai? Haan.
- Kya hum `w` print karte hain, `n` nahi? Haan.
- Kya hum sirf `a[0] .. a[w - 1]` print karte hain? Haan.
- Kya `w = 0` hone par bhi doosri line print hoti hai? Haan, khaali line ki tarah.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: `i` har box par chalta hai, aur `w` sirf tab hilta hai jab koi reading rehti hai.

[[visual:clean-list-dry-run]]

### Time complexity kya hai?

Har box ek baar padha jaata hai aur zyada se zyada ek baar likha jaata hai, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Readings ke liye khud `O(n)`, aur extra `O(1)`: sirf `i` aur `w`.

### Dilchasp observations

- Ek hi array par do indexes chalte hain: `i` padhta hai, `w` likhta hai. Likhne wala padhne wale se kabhi aage nahi jaata.
- `w` ke baad wale boxes saaf nahi hote. Unme purani values rehti hain, aur ye theek hai, kyunki hum unhe kabhi print nahi karte.
- Yahi loop kuch bhi hata sakta hai: test `a[i] < 0` badlo aur ye zero, ya ek value, ya odd numbers hata dega.

### Aam galtiyan

- `< 0` ki jagah `<= 0`, jo asli zero phenk deta hai.
- `w` ki jagah `n` print karna.
- Compaction ke baad saare `n` boxes print karna.
- Kuch na bachne par khaali doosri line bhool jaana.

### Hamare tests kin edge cases ko jaanchte hain

Ek reading (rehne wali, kachra ya zero), `10^5` readings, har reading negative, koi reading negative nahi, sirf zero, kachra sirf shuru me ya sirf aakhir me, kachra aur achhi readings baari-baari, aur 0 ke bagal me -1.

### Interview follow-ups

- "Kachra readings bhi print karo, kram me." Unhe doosre pass me ikattha karo, ya chalte waqt ek doosri list me.
- "Library call se vector se negatives hatao." C++ me `remove_if` aur phir `erase` theek yahi write-index walk karte hain.

**Reflection naye idea ko purane se jodta hai: ye array modification wala write-index compaction hai, ek aise niyam ke saath jo zero ko rakhta hai.**
