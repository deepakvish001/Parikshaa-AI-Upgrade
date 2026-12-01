## Samasya

**`n` rows ki seedhi print karo: row `i` me `i` stars. Ise ek recursive function `stairs(n)` se karo jo pehle chhoti seedhi print kare aur phir aakhri row.**

```text
Input    Output
4        *
         **
         ***
         ****
```

4 ki seedhi = 3 ki seedhi, aur uske neeche 4 stars ki ek aur row.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal base case tay karte hain, aur base case hi wo hissa hai jisme log sabse zyada galti karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek number** `n` milta hai.
- Hum **theek `n` lines** print karte hain. `n + 1` nahi, `n − 1` nahi.
- Line `i` me **theek `i` stars** hain, aage ya peeche koi space nahi.
- **Sabse chhoti row pehle aati hai**. Rows ka kram hi is samasya ki jaan hai.
- Rows **recursion** chunta hai, loop nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void stairs(int n) {
    // base case: n == 0, print nothing
    // recursive case: the smaller staircase, then one row of n stars
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (steps ki ginti), bahar kya aata hai (stars ki rows), aur ye ki function khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**. `n` kam se kam 1 hai, par hamara function andar se `stairs(0)` tak phir bhi pahunchega.
- `n` kitna bada ho sakta hai? **500.** To recursion zyada se zyada 501 frames gehri hai: har language me surakshit.
- Kul kitne stars? `n = 500` ke liye **lagbhag 125,000**, to output chhota hai.

### Output ke baare me sawaal

- Kya kisi line me space hai? **Nahi**, sirf stars.
- Kya kahin khaali line hai? **Nahi**. Har line me kam se kam ek star hai.

> **Note:** "Kya khaali line hai?" bekaar sawaal lagta hai, par ye ek asli bug pakadta hai: galat jagah ka base case 0 stars ki ek row print karta hai, jo ek khaali line hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  *
```

**Kyun ye example?** Ye sabse chhota input hai. Ek row, ek star. Ye dikhata hai ki `stairs(1)` matlab "kuch nahi, phir ek star".

```text
n = 2   ->  *
            **
```

**Kyun ye example?** Ye pehla input hai jahan kram maayne rakhta hai. Agar badi row pehle aayi, to yahin turant dikh jaayega.

```text
n = 4   ->  *  **  ***  ****   (four lines)
```

**Kyun ye example?** Ye itna lamba hai ki calls ko neeche jaate aur wapas aate dekh sakein, aur itna chhota ki dimaag me aa jaaye. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- `n` ki seedhi me `n − 1` ki seedhi **shaamil** hai: wahi rows, wahi kram, upar ki taraf.
- Yaani samasya **apni hi chhoti copy** ke roop me define hoti hai. Yahi nishaani hai ki recursion fit baithta hai.
- Sabse chhoti seedhi **0 steps** wali hai. Usme koi row hi nahi.

### Brute force

Sabse seedha idea ek loop hai: `i` ko 1 se `n` tak chalao, aur `i` stars ki row print karo.

```python
for i in range(1, n + 1):
    print("*" * i)
```

Ye sahi aur aasan hai. Par samasya recursion ka abhyaas maangti hai, to chalo recursive roop dhoondhte hain. Loop phir bhi kaam ka hai: ye doosri raay hai jisse hum milaan kar sakte hain.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `stairs(n − 1)` pehle se kaam karta hai: wo rows 1 se `n − 1` tak, kram se, print karta hai. To `stairs(n)` ke liye kya bacha? Sirf **`n` stars ki ek row, uske baad print karni**.

Isse do hisse milte hain:

- **Base case:** `n == 0`. Kuch print mat karo aur return karo.
- **Recursive case:** `stairs(n − 1)` bulao, phir `n` stars print karo.

```python
def stairs(n):
    if n == 0:
        return
    stairs(n - 1)
    print("*" * n)
```

Har call base case ki taraf badhti hai: har baar `n` 1 se ghatta hai, to wo 0 tak pahunchega hi.

Chalo `n = 4` par haath se chalate hain aur call stack banate hain. Har dabba ek frame hai jiska apna `n` hai:

```text
stairs(4)  waits
  stairs(3)  waits
    stairs(2)  waits
      stairs(1)  waits
        stairs(0)  base case, returns
      stairs(1)  prints *
    stairs(2)  prints **
  stairs(3)  prints ***
stairs(4)  prints ****
```

Neeche jaate waqt kuch print nahi hota: har frame call par ruka intezaar kar raha hai. Wapas upar aate waqt har frame wahin se aage chalta hai jahan ruka tha aur apni row print karta hai. **Print call ke baad hai, isliye wo wapas upar aate waqt chalta hai, sabse chhoti row pehle.**

> **Note:** Har frame ka apna `n` hai. Jab `stairs(1)` ek star print karta hai, uske neeche `stairs(4)` ke frame me abhi bhi `n = 4` hai, bina chhue.

Ek galat raasta jo dekhna chahiye: print ko call se **pehle** rakh do.

```python
def stairs(n):
    if n == 0:
        return
    print("*" * n)
    stairs(n - 1)
```

`n = 4` ke liye ye `****`, `***`, `**`, `*` print karta hai: seedhi ulti ho gayi. `n = 1` ke liye ye phir bhi sahi hai, isliye sirf `n = 1` wala test ise nahi pakadta. **Seekh: call se pehle ka code neeche jaate waqt chalta hai, call ke baad ka code wapas aate waqt. Ek line ko call ke paar le jaane se kram ulat jaata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya ek base case hai jo khud ko bulaaye **bina** return karta hai? Haan, `n == 0`.
- Kya har call **chhoti** hoti hai? Haan, `n − 1`.
- Kya base case `n == 0` hai, `n < 0` nahi? `n < 0` ke saath call `stairs(0)` 0 stars ki row print karti hai: pehli line khaali.
- Kya row call ke **baad** print hoti hai? Haan.

Hum rows ko `out` me jama karte hain aur aakhir me print karte hain; ye har row alag print karne se tez hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base case, phir har frame wapas aate waqt apni row jodta hai.

[[visual:stairs-dry-run]]

### Time complexity kya hai?

Kul `n + 1` calls hain. Call `i` `i` stars ki row banati hai, to kul kaam `1 + 2 + ... + n` hai, lagbhag `n²/2` stars. Time complexity `O(n²)` hai, jo khud output ka size hai: stars ko ek-ek karke print karne se tez koi tareeka nahi.

### Space complexity kya hai?

Call stack me zyada se zyada `n + 1` frames hote hain, to stack ke liye `O(n)`. Output ka text `O(n²)` characters hai.

### Dilchasp observations

- Recursive code definition jaisa padhta hai: "seedhi = chhoti seedhi + ek row".
- Sirf **print ki jagah** kram tay karti hai. Call se pehle to n se 1, call ke baad to 1 se n.
- Yahan gehraai zyada se zyada 501 hai, to recursion surakshit hai. `n = 10^6` ke liye loop behtar auzaar hota.

### Aam galtiyan

- Call se pehle print karna: seedhi ulti.
- Base case `n < 0`: upar ek extra khaali line.
- Base case hi nahi: calls `n = −1, −2, ...` tak jaati hain jab tak stack overflow na ho.
- Har star ke baad space jodna. Checker poori lines milaata hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (ek star), `n = 2` (pehla case jahan kram maayne rakhta hai), 3 se 10 tak chhote values, random sizes, aur sabse badi seedhi `n = 500` lagbhag 125,000 stars ke saath.

### Interview follow-ups

- "Seedhi ulti print karo." Print ko call se pehle le jao.
- "Ise right-aligned print karo, stars se pehle spaces ke saath." `i` stars wali row se pehle `n − i` spaces aate hain, to function ko doosre parameter ki tarah `n` chahiye.

**Reflection naye idea ko purane se jodta hai: 1 se `n` tak ka loop aur recursion ek hi seedhi hain; recursion bas use stack khulte waqt upar wali row se banata hai.**
