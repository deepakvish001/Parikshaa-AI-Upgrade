## Samasya

**`walk(n)` ka call tree print karo, har line par ek call us kram me jisme calls shuru hoti hain, gehraai ke har level ke liye 2 spaces, aur phir line `calls: C`.**

```text
Input    Output
1        walk(3)
3          walk(2)
             walk(1)
             walk(0)
           walk(1)
         calls: 5
```

`walk(3)` pehle `walk(2)` ko bulata hai, aur `walk(2)` apna poora subtree khatam karta hai, uske baad hi depth 1 par `walk(1)` shuru hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sawaal tasveer ke baare me hain: "spaces kaun tay karta hai?" aur "lines kis kram me aati hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Line **tab print hoti hai jab call shuru hoti hai**, uske bachchon se pehle.
- Spaces call ki **depth** se aate hain, uski value `n` se nahi.
- Pehla bachcha **`walk(n - 1)`** hai, doosra **`walk(n - 2)`**.
- `walk(0)` aur `walk(1)` **leaves** hain: har ek ki ek line, koi bachcha nahi.
- Har tree ke baad aata hai **`calls: C`**, us tree ki lines ki ginti.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int walk(int n, int depth, string& lines) {
    // add 2 * depth spaces + "walk(n)" to lines
    // leaf: return 1
    // otherwise: walk(n - 1, depth + 1), walk(n - 2, depth + 1), return the count
}
```

Har line abhi nahi pata. Par ye pata hai ki **neeche** kya jaata hai (depth) aur **upar** kya aata hai (ginti).

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Tree sirf ek line `walk(0)` hai.
- `n` kitna bada hai? **16 tak.**
- Kitne trees? **3 tak.**

### Output ke baare me sawaal

- `n = 16` ke liye kitni lines? **3193 calls**, to 3193 lines aur ek `calls` wali line.
- Line ke ant me spaces? **Nahi.**
- Tree kitna gehra hai? Root ke neeche **zyada se zyada 15 levels**, to zyada se zyada 30 spaces.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  walk(1)
            calls: 1
```

**Kyun ye example?** Ye ek leaf hai. Function khud ko print karke ruk jaata hai, to ginti 1 hai.

```text
n = 2   ->  walk(2)
              walk(1)
              walk(0)
            calls: 3
```

**Kyun ye example?** Ye bachchon wala sabse chhota tree hai. Ye kram dikhata hai: `walk(1)` pehle, `walk(0)` baad me, dono depth 1 par.

```text
n = 3   ->  walk(3)
              walk(2)
                walk(1)
                walk(0)
              walk(1)
            calls: 5
```

**Kyun ye example?** Pehle bachche ke apne bachche hain. Wo sab doosre bachche `walk(1)` ke shuru hone se pehle print hote hain. Ye pehla sample hai, aur ise hum haath se chalayenge.

Chalo `walk(3, 0)` ko shuru se chalate hain aur har line par stack likhte hain:

```text
stack                         line printed
walk(3,0)                     walk(3)
walk(3,0) walk(2,1)           "  walk(2)"
walk(3,0) walk(2,1) walk(1,2) "    walk(1)"   returns 1
walk(3,0) walk(2,1) walk(0,2) "    walk(0)"   returns 1
walk(3,0) walk(2,1)           walk(2) returns 1 + 1 + 1 = 3
walk(3,0) walk(1,1)           "  walk(1)"     returns 1
walk(3,0)                     walk(3) returns 1 + 3 + 1 = 5
```

**Ek line ki depth stack par uske neeche wale frames ki ginti hai**. Isiliye depth ko call ke saath safar karna padta hai.

Kuch observations:

- `walk(n)` ke tree me `walk(n - 1)` ka poora tree aur `walk(n - 2)` ka poora tree hai, ek level gehra.
- To `calls(n) = 1 + calls(n - 1) + calls(n - 2)`, saath me `calls(0) = calls(1) = 1`. Isse 1, 1, 3, 5, 9, 15, 25 milte hain, aur `n = 16` ke liye 3193.
- Ginti tezi se badhti hai, `n` ke har step par lagbhag 1.6 guna. Isiliye `n` 16 par rukta hai.

### Brute force

Ek seedha idea hai pehle tree ko data ki tarah banana, phir print karna:

```python
def build(n):
    if n < 2:
        return [n]
    return [n, build(n - 1), build(n - 2)]
```

Phir `(node, depth)` jodon ke stack wala ek loop har node print karta hai aur uske bachchon ko ulte kram me push karta hai, taaki pehla bachcha pehle nikle. Ye chalta hai, par ye poora tree memory me rakhta hai, aur push ka kram haath se sahi rakhna padta hai. Iska time seedhe recursion jaisa hi hai, har call ke liye ek step. Tree ko data ki tarah banana tabhi faayde ka hai jab tree ko ek se zyada baar dekhna ho.

### Optimal

Chalo **leap of faith** do baar lete hain.

- **Neeche jaate waqt:** ek call apni depth jaanti hai. Uske bachche theek ek level gehre hain, to hum `depth + 1` bhejte hain.
- **Upar aate waqt:** maan lo `walk(n - 1, depth + 1)` apna poora subtree sahi print karta hai aur apni calls ki ginti `left` lautata hai, aur waise hi `walk(n - 2, depth + 1)` aur `right`. To ye call sirf apni line jodti hai aur `1 + left + right` lautati hai.

- **Base case:** `n < 2`. Line jodo, 1 lautao.
- **Recursive case:** line jodo, `walk(n - 1)` bulao, phir `walk(n - 2)`, `1 + left + right` lautao.

Ek galat raasta jo dekhna chahiye: "`walk(n)` ki line ko `n` jode spaces milte hain". `walk(3)` ke liye isse root ko 6 spaces milte hain aur dono leaves `walk(0)` ko koi nahi, to tasveer ulti ho jaati hai. **Seekh: depth call ki tree me jagah ki khoobi hai, uske argument ki nahi. Agar chahiye, to use neeche bhejo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya line do calls se **pehle** judti hai? Haan, calls usi kram me shuru hoti hain.
- Kya `walk(n - 1)` `walk(n - 2)` se **pehle** bulaya jaata hai? Haan.
- Kya leaf **1** lautati hai, aur andar ki call **1 +** apne bachche? Haan: 1 khud call hai.
- C++ aur Java me kya hum text jama karke ek baar print karte hain? Haan, `string` / `StringBuilder`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: neeche jaate waqt lines `lines` me jaati hain, aur upar aate waqt ginti wapas aati hai.

[[visual:indent-calls-dry-run]]

### Time complexity kya hai?

Har call zyada se zyada `2n + 8` characters ki ek line likhti hai. To ek tree ke liye Time complexity `O(C · n)` hai, jahan `C = calls(n)` zyada se zyada 3193 hai.

### Space complexity kya hai?

Stack zyada se zyada `n + 1` frames ka hai, to `O(n)`. Output text khud `O(C · n)` hai.

### Dilchasp observations

- Calls se **pehle** print karna ye kram deta hai, jise preorder kehte hain. Calls ke baad print karne se `n = 3` ke liye `walk(1)`, `walk(0)`, `walk(2)`, `walk(1)`, `walk(3)` aata.
- Tree me hisse dohraaye jaate hain: `walk(4)` ke tree me `walk(2)` do baar aata hai. Aage tum inhe dohraana rokna seekhoge.

### Aam galtiyan

- Depth ki jagah `n` se indent karna.
- Pehle `walk(n - 2)` bulana: sahi ginti, galat tasveer.
- 1 ke bina `left + right` lautana: sirf leaves ginna.

### Edge cases jo hamare tests jaanchte hain

`n = 0` aur `n = 1`, `n = 2`, ek test me teen trees, aur `walk(16)` ke teen trees.

### Interview follow-ups

- "Har call ko tab print karo jab wo **lautti** hai, uski ginti ke saath." Print ko do calls ke baad le jao.
- "Sabse gehri leaf ki depth print karo." `n ≥ 1` ke liye ye `n - 1` hai; apne tree se jaancho.

**Reflection: ek recursive function apne arguments me jaankari neeche le ja sakta hai aur apni return value me jawab upar la sakta hai, aur tree dono dikhata hai.**
